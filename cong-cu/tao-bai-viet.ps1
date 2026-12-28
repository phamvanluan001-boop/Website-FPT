# Dựng trang bài viết từ các thư mục trong bai-viet/. Cách dùng: bai-viet/HUONG-DAN.txt
#
#   tao-bai-viet.cmd                     hỏi tiêu đề bài mới, để trống thì cập nhật toàn bộ
#   tao-bai-viet.cmd -TieuDe "Tên bài"   tạo thư mục cho bài mới
#   tao-bai-viet.cmd -CapNhat            cập nhật toàn bộ, không hỏi
#
# Mỗi lần cập nhật, công cụ còn chép đầu trang và chân trang từ index.html sang mọi trang khác,
# chép thẻ gói, ưu đãi, phần chọn gói theo căn nhà sang các trang của từng vùng ($TrangVung bên dưới),
# và viết lại số tiền ghi sẵn trong mọi trang theo bảng giá js/goi-cuoc.js.
param([string]$TieuDe, [switch]$CapNhat)
$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}

$Goc = Split-Path $PSScriptRoot
$ThuMucBai = Join-Path $Goc 'bai-viet'
$NhanDien = 'Tạo tự động từ'
$TenTrang = 'Tư vấn Internet FPT'
$TrangVung = 'internet-fpt-ha-noi.html', 'internet-fpt-mien-bac.html' # trang chạy quảng cáo theo vùng
$NoiMacDinh = @{ 'internet-fpt-ha-noi.html' = 'ha-noi-ngoai-thanh'; 'internet-fpt-mien-bac.html' = 'mien-bac' } # nơi khách thấy giá đầu tiên khi mở trang
$Utf8 = New-Object Text.UTF8Encoding($false)
$script:SoCanhBao = 0

# Nhóm bài: tên ghi trong noi-dung.txt, mã dùng cho địa chỉ, câu giới thiệu, các gói gợi ý khi bài không ghi dòng "Gói".
$NHOM = @(
  @{ ten = 'Chọn gói'; ma = 'chon-goi'; loi = 'Theo kiểu nhà, số người và việc bạn hay dùng.'; goi = 'sky, sky-f1, combo-sky' }
  @{ ten = 'Đăng ký'; ma = 'dang-ky'; loi = 'Giấy tờ, các bước và thời gian chờ.'; goi = 'giga, sky, combo-sky' }
  @{ ten = 'WiFi và Internet'; ma = 'wifi'; loi = 'Giải thích những từ hay gặp khi chọn mạng.'; goi = 'sky, sky-f1, speedx1' }
  @{ ten = 'Truyền hình'; ma = 'truyen-hinh'; loi = 'FPT Play có gì, xem trên thiết bị nào.'; goi = 'combo-giga, combo-sky, combo-meta' }
  @{ ten = 'Camera'; ma = 'camera'; loi = 'Chọn loại, chọn chỗ đặt, lưu video.'; goi = 'camera-play-4, camera-iq4s, camera-3-trong-ngoai' }
  @{ ten = 'Tin FPT'; ma = 'tin-fpt'; loi = 'Ưu đãi đang chạy và chuyện ở FPT.'; goi = 'combo-sky, sky, speedx1' }
)

# Chữ không nên có trong bài, kèm lý do. Công cụ chỉ nhắc, không chặn. Dòng "Nguồn" cuối bài được bỏ qua.
$KhongNen = [ordered]@{
  '(?<!\d)1[89]00[ .]?\d{3,4}(?!\d)' = 'trang không nêu số tổng đài. Khách cần hỗ trợ thì chỉ sang fpt.vn.'
  'tổng đài|hotline|trung tâm bảo hành' = 'dễ bị hiểu là trang hỗ trợ của FPT. Khách cần hỗ trợ thì chỉ sang fpt.vn.'
  'sửa lỗi|báo lỗi|khắc phục|khởi động lại|khôi phục|về mặc định|quên mật khẩu|cấu hình modem|192\.168\.|mở port|firmware|sửa chữa|bảo trì|bảo dưỡng' = 'giống bài hỗ trợ kỹ thuật, trang này không viết loại bài đó.'
  '\b(?:viettel|vnpt|vinaphone|mobifone|sctv|starlink|netflix|chromecast|tp-?link|tenda|momo|zalopay|vnpay|shopeepay)\b' = 'tên hãng hoặc dịch vụ khác. Chỉ viết về dịch vụ FPT.'
  'rẻ nhất|nhanh nhất|tốt nhất|mạnh nhất|số 1 việt nam|hàng đầu|tuyệt đối' = 'lời khẳng định khó chứng minh.'
  'chính thức|đại lý ủy quyền' = 'dễ bị hiểu là trang của công ty.'
  'voucher|50\.000đ|miễn phí lắp' = 'trang này không nhắc ưu đãi đó.'
  'lắp đặt|lắp mạng|lắp wifi|lắp internet' = 'trang này dùng chữ "đăng ký", "triển khai".'
  '(?<=\]\()https?://(?!(?:[\w-]+\.)*fpt\.vn[/)])[^)\s]+' = 'liên kết ra ngoài fpt.vn.'
}

function Canh-Bao([string]$Bai, [string]$Loi) { $script:SoCanhBao++; Write-Host "  ! ${Bai}: $Loi" -ForegroundColor Yellow }
function Ma-Html([string]$Chu) { $Chu.Replace('&', '&amp;').Replace('<', '&lt;').Replace('>', '&gt;').Replace('"', '&quot;') }
function Ma-Json([string]$Chu) { '"' + $Chu.Replace('\', '\\').Replace('"', '\"').Replace('<', '\u003c').Replace("`t", ' ') + '"' }
function Tien([long]$So) { if ($So) { $So.ToString('#,0', [Globalization.CultureInfo]::InvariantCulture).Replace(',', '.') + 'đ' } else { 'Liên hệ' } }
function Doc-Tep([string]$Tep) { [IO.File]::ReadAllText($Tep) -replace "`r`n", "`n" }
function Ghi-NeuKhac([string]$Tep, [string]$Chu) {
  $Chu = $Chu -replace "`r`n", "`n"
  if ((Test-Path -LiteralPath $Tep) -and (Doc-Tep $Tep) -ceq $Chu) { return }
  [IO.File]::WriteAllText($Tep, $Chu, $Utf8)
  $script:DaDoi += $Tep.Substring($Goc.Length + 1)
}

# "Đăng ký WiFi 7" -> "dang-ky-wifi-7"
function Ten-KhongDau([string]$Chu) {
  $tach = $Chu.ToLowerInvariant().Replace([string][char]0x111, 'd').Normalize([Text.NormalizationForm]::FormD)
  $ten = ((($tach -replace '\p{Mn}', '') -replace '[^a-z0-9]+', '-').Trim('-'))
  if ($ten.Length -gt 60) { $ten = ($ten.Substring(0, 61) -replace '-[^-]*$', '').Trim('-') }
  $ten
}

# Giá và tên gói lấy từ js/goi-cuoc.js, nên giá trong bài luôn khớp với bảng giá.
function Doc-Goi {
  $bang = @{}
  foreach ($m in [regex]::Matches((Doc-Tep (Join-Path $Goc 'js\goi-cuoc.js')), "(?m)^\s*'([\w-]+)': \{ ten: '([^']+)', nhom: '(\w+)'(?:, xuong: (\d+), len: (\d+))?, gia: \{([^}]*)\}")) {
    $gia = @{}
    foreach ($g in [regex]::Matches($m.Groups[6].Value, "'([\w-]+)': (\d+)")) { $gia[$g.Groups[1].Value] = [long]$g.Groups[2].Value }
    $bang[$m.Groups[1].Value] = @{ ma = $m.Groups[1].Value; ten = $m.Groups[2].Value; nhom = $m.Groups[3].Value; xuong = [int]('0' + $m.Groups[4].Value); len = [int]('0' + $m.Groups[5].Value); gia = $gia }
  }
  if (-not $bang.Count) { throw 'Không đọc được bảng giá trong js/goi-cuoc.js' }
  # "mien-bac" là giá thấp nhất trong 14 tỉnh, thành, tính giống js/mien-bac.js. tu: các tỉnh không cùng giá, trang ghi thêm chữ "từ".
  $tinh = @([regex]::Matches([regex]::Match((Doc-Tep (Join-Path $Goc 'js\mien-bac.js')), 'TINH = \[([^\]]*)\]').Groups[1].Value, "'([\w-]+)'") | ForEach-Object { $_.Groups[1].Value })
  if (-not $tinh.Count) { throw 'Không đọc được danh sách tỉnh trong js/mien-bac.js' }
  foreach ($g in $bang.Values) {
    $cac = @($tinh | ForEach-Object { if ($g.gia.ContainsKey($_)) { $g.gia[$_] } else { $g.gia['toan-quoc'] } } | Where-Object { $_ } | Sort-Object)
    $g.gia['mien-bac'] = if ($cac.Count) { $cac[0] } else { 0 }
    $g.tu = $cac.Count -and $cac[-1] -gt $cac[0]
  }
  $bang
}
function Gia-Goi([string]$Ma, [string]$Noi = 'toan-quoc') { $g = $script:GOI[$Ma].gia; if ($g.ContainsKey($Noi)) { $g[$Noi] } else { $g['toan-quoc'] } }
function Toc-Do([int]$So) { if ($So -ge 1000) { "$($So / 1000) Gbps" } else { "$So Mbps" } }

# Số tiền ghi sẵn trong trang phải đúng giá ở nơi mặc định của trang đó, vì Google và khách có mạng chậm đọc nó trước khi JS chạy.
# Sau đó js/chung.js, js/dia-phuong.js tính lại theo nơi khách chọn. Đổi cách tính ở hai tệp đó thì đổi cả ở đây.
function Dien-Gia([string]$Trang, [string]$Noi) {
  $bangGia = Doc-Tep (Join-Path $Goc 'js\goi-cuoc.js')
  $giam = [double][regex]::Match($bangGia, 'UU_DAI = \{ giam: ([\d.]+)').Groups[1].Value
  $phi = [long][regex]::Match($bangGia, 'PHI_HOA_MANG = (\d+)').Groups[1].Value
  if (-not $giam -or -not $phi) { throw 'Không đọc được mức giảm hoặc phí hòa mạng trong js/goi-cuoc.js' }
  $con = { param($ma) Tien ([long][Math]::Round((Gia-Goi $ma $Noi) * (1 - $giam))) }
  $tong = { param($ma) $so = Gia-Goi $ma $Noi; if ($so) { $(if ($Noi -eq 'mien-bac' -and $script:GOI[$ma].tu) { 'từ ' }) + (Tien ($so * 12 + $phi)) } else { 'Liên hệ' } }
  $Trang = [regex]::Replace($Trang, '(<[a-z]+ [^>]*?data-(gia-cua|giam-cua|gia-tai|gia-min|chenh|tong)="([^"]+)"[^>]*>)[^<]*', {
    param($m)
    $a, $b, $c = $m.Groups[3].Value -split ' '
    $m.Groups[1].Value + $(switch ($m.Groups[2].Value) {
        'gia-cua' { Tien (Gia-Goi $a $Noi) }
        'giam-cua' { & $con $a }
        'gia-tai' { Tien (Gia-Goi $a $b) }
        'gia-min' { Tien ([long](@($a, $b, $c) | Where-Object { $_ } | ForEach-Object { Gia-Goi $_ $Noi } | Where-Object { $_ } | Measure-Object -Minimum).Minimum) }
        'chenh' { $o = if ($c) { $c } else { $Noi }; Tien ((Gia-Goi $a $o) - (Gia-Goi $b $o)) }
        'tong' { & $tong $a }
      })
  })
  # Thẻ gói. Gói chưa có giá ở nơi này thì ẩn, giống js/the-goi.js.
  $Trang = [regex]::Replace($Trang, '(?s)<article ([^>]*?data-goi="([\w-]+)"[^>]*)>(.*?)</article>', {
    param($m)
    $ma = $m.Groups[2].Value; $so = Gia-Goi $ma $Noi
    $dau = ($m.Groups[1].Value -replace ' (?:data-tu|hidden)(?=\s|$)') + $(if ($Noi -eq 'mien-bac' -and $script:GOI[$ma].tu) { ' data-tu' }) + $(if (-not $so) { ' hidden' })
    $than = $m.Groups[3].Value -replace '(<strong data-gia>)[^<]*', ('${1}' + (Tien $so)) -replace '(<b data-giam>)[^<]*', ('${1}' + (& $con $ma))
    "<article $dau>$than</article>"
  })
  # Phiếu báo giá mở ra với gói ghi ở data-phieu="..." của form, không ghi thì là Internet Sky
  $ma = [regex]::Match($Trang, ' data-phieu="([\w-]+)"').Groups[1].Value; if (-not $ma) { $ma = 'sky' }
  $so = Tien (Gia-Goi $ma $Noi)
  $Trang -replace '(<dd data-p="cuoc">)[^<]*', ('${1}' + $so) -replace '(<dd data-p="tong">)[^<]*', ('${1}' + (& $tong $ma))
}

# Giá viết trong bài: {sky}  {sky@ha-noi-noi-thanh}  {chênh sky-f1 sky}
# $Tron: trả về chữ thường, dùng cho phần mô tả của trang.
function Doi-Gia([string]$Bai, [string]$Chu, [switch]$Tron) {
  [regex]::Replace($Chu, '\{(chênh )?([\w-]+)(?:@([\w-]+)| ([\w-]+))?\}', {
    param($m)
    $a = $m.Groups[2].Value; $noi = $m.Groups[3].Value; $b = $m.Groups[4].Value
    foreach ($ma in @($a, $b)) { if ($ma -and -not $script:GOI.ContainsKey($ma)) { Canh-Bao $Bai "không có gói `"$ma`" trong js/goi-cuoc.js."; return $m.Value } }
    if ($m.Groups[1].Success) { $so = Tien ((Gia-Goi $a) - (Gia-Goi $b)); $thuoc = "data-chenh=`"$a $b`"" }
    elseif ($noi) { $so = Tien (Gia-Goi $a $noi); $thuoc = "data-gia-tai=`"$a $noi`"" }
    else { $so = Tien (Gia-Goi $a); $thuoc = "data-gia-cua=`"$a`"" }
    if ($Tron) { $so } else { "<span $thuoc>$so</span>" }
  })
}
function Dinh-Dang([string]$Bai, [string]$Chu) {
  $h = [regex]::Replace((Ma-Html $Chu), '\*\*(.+?)\*\*', '<b>$1</b>')
  $h = [regex]::Replace($h, '\[([^\]]+)\]\(((?:https?://|#|[\w-]+\.html)[^\s)]*)\)', {
    param($m)
    $dich = $m.Groups[2].Value
    if ($dich -notmatch '^http') { $script:LienKet += , @($Bai, $dich) }
    '<a href="' + $dich + '"' + $(if ($dich -match '^http') { ' target="_blank" rel="noopener"' }) + '>' + $m.Groups[1].Value + '</a>'
  })
  Doi-Gia $Bai $h
}
function Bo-DinhDang([string]$Bai, [string]$Chu) { (Doi-Gia $Bai $Chu -Tron) -replace '\*\*', '' -replace '\[([^\]]+)\]\([^)]+\)', '$1' }

function Kich-ThuocAnh([string]$Tep) {
  Add-Type -AssemblyName System.Drawing
  $luong = [IO.File]::OpenRead($Tep)
  try { $anh = [Drawing.Image]::FromStream($luong, $false, $false); $kq = @($anh.Width, $anh.Height); $anh.Dispose(); $kq } finally { $luong.Dispose() }
}
function The-Anh([string]$Bai, [string]$Tep, [string]$Chu, [string]$Them) {
  $duong = Join-Path (Join-Path $ThuMucBai $Bai) $Tep
  if (-not (Test-Path -LiteralPath $duong)) { Canh-Bao $Bai "chưa có ảnh $Tep."; return '' }
  $nang = (Get-Item -LiteralPath $duong).Length
  if ($nang -gt 400KB) { Canh-Bao $Bai ("ảnh $Tep nặng {0:N0} KB, trang mở chậm. Nên thu còn rộng 1200px." -f ($nang / 1KB)) }
  $rong, $cao = Kich-ThuocAnh $duong
  "<img src=`"bai-viet/$Bai/$Tep`" width=`"$rong`" height=`"$cao`" alt=`"$(Ma-Html $Chu)`"$Them>"
}

# Một dòng gói cước: tên, câu giải thích, giá theo khu vực, nút đăng ký
function Dong-Goi([string]$Bai, [string]$Ma, [string]$Loi, [string]$NguonDon) {
  $g = $script:GOI[$Ma]
  if (-not $g) { Canh-Bao $Bai "không có gói `"$Ma`" trong js/goi-cuoc.js."; return '' }
  if (-not $Loi) { $Loi = if ($g.xuong) { "$(Toc-Do $g.xuong) tải xuống, $(Toc-Do $g.len) tải lên" } else { 'Giá thiết bị, trả một lần' } }
  "<li><div><b>$(Ma-Html $g.ten)</b><span>$(Dinh-Dang $Bai $Loi)</span></div><strong data-gia-cua=`"$Ma`">$(Tien (Gia-Goi $Ma))</strong><button class=`"nut nut--nho`" type=`"button`" data-mo=`"#hop-dang-ky`" data-chon=`"$(Ma-Html $g.ten)`" data-nguon=`"$NguonDon`">Đăng ký</button></li>"
}

# Đổi phần chữ dưới dấu --- thành HTML
function Doi-NoiDung([string]$Bai, [string[]]$Dong) {
  $ra = New-Object Collections.Generic.List[string]; $muc = New-Object Collections.Generic.List[object]
  $dang = ''; $nguon = ''; $dongBang = 0
  $dongThe = @{ ul = '</ul>'; ol = '</ol>'; goi = '</ul>'; bang = '</tbody></table></div>' }
  $moThe = @{ ul = '<ul>'; ol = '<ol>'; goi = '<ul class="goi-ngan">'; bang = '<div class="cuon"><table class="bang-chu">' }
  foreach ($d in $Dong) {
    $c = $d.Trim()
    if ($c.StartsWith('//') -or $c -match '^\|[\s|:-]+\|$') { continue }
    $loai = if ($c -match '^[-•]\s+') { 'ul' } elseif ($c -match '^\d+[.)]\s+') { 'ol' } elseif ($c -match '^gói:') { 'goi' } elseif ($c -match '^\|.*\|$') { 'bang' } else { '' }
    if ($dang -and $loai -ne $dang) { $ra.Add($dongThe[$dang]); $dang = '' }
    if (-not $c) { continue }
    if ($loai -and -not $dang) { $ra.Add($moThe[$loai]); $dang = $loai; $dongBang = 0 }
    if ($loai -eq 'ul' -or $loai -eq 'ol') { $ra.Add('<li>' + (Dinh-Dang $Bai ($c -replace '^([-•]|\d+[.)])\s+', '')) + '</li>') }
    elseif ($loai -eq 'goi') { $p = ($c -replace '^gói:\s*', '') -split '\s*\|\s*', 2; $ra.Add((Dong-Goi $Bai $p[0].Trim() "$($p[1])" 'trong-bai')) }
    elseif ($loai -eq 'bang') {
      $o = @($c.Trim('|') -split '\|' | ForEach-Object { Dinh-Dang $Bai $_.Trim() }); $dongBang++
      if ($dongBang -eq 1) { $ra.Add('<thead><tr>' + (($o | ForEach-Object { "<th scope=`"col`">$_</th>" }) -join '') + '</tr></thead><tbody>') }
      else { $ra.Add("<tr><th scope=`"row`">$($o[0])</th>" + (($o | Select-Object -Skip 1 | ForEach-Object { "<td>$_</td>" }) -join '') + '</tr>') }
    }
    elseif ($c -match '^##\s+(.+)$') { $ten = $Matches[1]; $ma = "muc-$($muc.Count + 1)"; $muc.Add(@($ma, (Ma-Html (Bo-DinhDang $Bai $ten)))); $ra.Add("<h2 id=`"$ma`">$(Dinh-Dang $Bai $ten)</h2>") }
    elseif ($c -match '^###\s+(.+)$') { $ra.Add('<h3>' + (Dinh-Dang $Bai $Matches[1]) + '</h3>') }
    elseif ($c -match '^>\s*(.+)$') { $ra.Add('<p class="meo">' + (Dinh-Dang $Bai $Matches[1]) + '</p>') }
    elseif ($c -match '^\*\*Nguồn') { $nguon = Dinh-Dang $Bai $c }
    elseif ($c -match '^([\w.-]+\.(?:jpe?g|png|webp))\s*(?:\|\s*(.*))?$') {
      $tep = $Matches[1]; $chu = "$($Matches[2])".Trim(); $the = The-Anh $Bai $tep (Bo-DinhDang $Bai $chu) ' loading="lazy"'
      if ($the) { $ra.Add("<figure>$the" + $(if ($chu) { '<figcaption>' + (Dinh-Dang $Bai $chu) + '</figcaption>' }) + '</figure>') }
    }
    else { $ra.Add('<p>' + (Dinh-Dang $Bai $c) + '</p>') }
  }
  if ($dang) { $ra.Add($dongThe[$dang]) }
  @{ html = $ra.ToArray(); muc = $muc.ToArray(); nguon = $nguon }
}

function Doc-Ngay([string]$Bai, [string]$Chu, [string]$Ten) {
  if (-not $Chu) { return '' }
  $luc = [datetime]::MinValue
  if ([datetime]::TryParseExact($Chu, 'd/M/yyyy', [Globalization.CultureInfo]::InvariantCulture, 'None', [ref]$luc)) { return $luc.ToString('yyyy-MM-dd', [Globalization.CultureInfo]::InvariantCulture) }
  Canh-Bao $Bai "$Ten `"$Chu`" sai dạng. Viết như 21/12/2026."; ''
}

function Doc-Bai($ThuMuc) {
  $ma = $ThuMuc.Name
  $dong = (Doc-Tep (Join-Path $ThuMuc.FullName 'noi-dung.txt')).Normalize() -split "`n"
  $truong = @{}; $than = @(); $biet = 'tiêu đề', 'nhóm', 'ngày', 'mở đầu', 'gói', 'chú thích ảnh', 'hết hạn', 'trạng thái', 'google'
  for ($i = 0; $i -lt $dong.Count; $i++) {
    $c = $dong[$i].Trim()
    if ($c -match '^-{3,}$') { if ($i + 1 -lt $dong.Count) { $than = $dong[($i + 1)..($dong.Count - 1)] }; break }
    if (-not $c -or $c.StartsWith('//')) { continue }
    if ($c -match '^([^:]+):\s*(.*)$' -and $biet -contains $Matches[1].Trim().ToLower()) { $truong[$Matches[1].Trim().ToLower()] = $Matches[2].Trim() }
    else { Canh-Bao $ma "dòng $($i + 1) không hiểu, bỏ qua: $c" }
  }
  if (-not $truong['tiêu đề']) { Canh-Bao $ma 'chưa có "Tiêu đề", bỏ qua bài này.'; return }

  # Rà chữ, trừ dòng ghi chú và dòng nguồn. Tên và địa chỉ bài gốc là của fpt.vn nên giữ nguyên.
  $chu = @(@($truong['tiêu đề'], "$($truong['mở đầu'])", "$($truong['chú thích ảnh'])") + $than | Where-Object { "$_".Trim() -notmatch '^(?://|\*\*Nguồn)' }) -join "`n"
  foreach ($k in $KhongNen.Keys) {
    $thay = @([regex]::Matches($chu, $k, 'IgnoreCase') | ForEach-Object { $_.Value } | Select-Object -Unique)
    if ($thay.Count) { Canh-Bao $ma ('có "' + ($thay -join '", "') + '": ' + $KhongNen[$k]) }
  }
  if ($truong['tiêu đề'] -match '(?i)lắp') { Canh-Bao $ma 'tiêu đề có chữ "lắp". Tiêu đề hiện ở trang chủ, hãy dùng "đăng ký".' }

  $nhom = $NHOM | Where-Object { $_.ten -eq $truong['nhóm'] } | Select-Object -First 1
  if (-not $nhom) { Canh-Bao $ma ("không có nhóm `"$($truong['nhóm'])`". Chọn một trong: " + (($NHOM | ForEach-Object { $_.ten }) -join ', ')); $nhom = $NHOM[-1] }
  $nd = Doi-NoiDung $ma $than
  if (-not $nd.html.Count) { Canh-Bao $ma 'chưa có nội dung, bài được để ẩn.' }
  if ($nd.nguon -notmatch 'href="https://fpt\.vn/?"') { Canh-Bao $ma 'chưa có dòng "Nguồn" gắn link trang chủ https://fpt.vn. Mẫu nằm trong cong-cu/mau-noi-dung.txt.' }
  foreach ($m in [regex]::Matches($than -join "`n", '(?m)^(?!\s*//).*?\]\((https?://(?:[\w-]+\.)*fpt\.vn/[^)\s]+)\)')) { Canh-Bao $ma "đang gắn link thẳng tới $($m.Groups[1].Value). Link đó sau này có thể mất, chỉ gắn trang chủ https://fpt.vn." }
  $anh = Get-ChildItem -LiteralPath $ThuMuc.FullName -File | Where-Object { $_.Name -match '^anh-chinh\.(jpe?g|png|webp)$' } | Select-Object -First 1
  if (-not $anh) { Canh-Bao $ma 'chưa có ảnh anh-chinh.jpg.' }
  $moDau = "$($truong['mở đầu'])"
  if (-not $moDau) { Canh-Bao $ma 'chưa có "Mở đầu" (câu trả lời ngắn, hiện đầu bài và trên Google).' }
  @{
    ma = $ma; tep = "tin-$ma.html"; tieuDe = $truong['tiêu đề']; nhom = $nhom
    ngay = Doc-Ngay $ma $truong['ngày'] 'ngày'; hetHan = Doc-Ngay $ma $truong['hết hạn'] 'hết hạn'
    moDau = $moDau; moTa = Bo-DinhDang $ma $moDau; html = $nd.html; muc = $nd.muc; nguon = $nd.nguon
    anh = "$($anh.Name)"; chuAnh = "$($truong['chú thích ảnh'])"
    anhNho = $(if (Test-Path -LiteralPath (Join-Path $ThuMuc.FullName 'anh-nho.webp')) { 'anh-nho.webp' } else { "$($anh.Name)" })
    goi = @($(if ($truong['gói']) { $truong['gói'] } else { $nhom.goi }) -split '\s*,\s*' | Where-Object { $_ })
    nhap = "$($truong['trạng thái'])".ToLower() -eq 'nháp' -or -not $nd.html.Count
    anGoogle = "$($truong['google'])".ToLower() -eq 'ẩn'
  }
}

function Ngay-Dep([string]$Ngay) { if ($Ngay) { ($Ngay -split '-')[2, 1, 0] -join '/' } else { '' } }
# Bài có ngày hết hạn thì thẻ của nó tự ẩn sau ngày đó (js/chung.js đọc data-uu-dai)
function Han($b) { if ($b.hetHan) { " data-uu-dai=`"$($b.hetHan)`"" } else { '' } }
function Anh-Nho($b) { '<span class="tin-anh">' + $(if ($b.anhNho) { "<img src=`"bai-viet/$($b.ma)/$($b.anhNho)`" width=`"480`" height=`"270`" alt=`"`" loading=`"lazy`">" }) + '</span>' }
# Dòng tin ở trang chủ: ảnh nhỏ bên trái
function The-Nho($b) { "<a class=`"tin-nho`" href=`"$($b.tep)`"$(Han $b)>$(Anh-Nho $b)<div><h3>$(Ma-Html $b.tieuDe)</h3><small>$(Ngay-Dep $b.ngay)</small></div></a>" }
# Thẻ bài ở trang tin tức và mục "Đọc tiếp". $Lon: bài mới nhất, ảnh lớn kèm đoạn mở đầu. $An: chờ khách bấm "Xem thêm bài".
function The-Tin($b, [string]$H = 'h3', [switch]$Lon, [switch]$An) {
  $anh = if ($Lon -and $b.anh) { '<span class="tin-anh">' + (The-Anh $b.ma $b.anh '' ' fetchpriority="high"') + '</span>' } else { Anh-Nho $b }
  $lop = if ($Lon) { 'tin-the tin-the--lon' } else { 'tin-the' }
  $moDau = if ($Lon) { '<p>' + (Ma-Html $b.moTa) + '</p>' } else { '' }
  $thuoc = (Han $b) + $(if ($An) { ' hidden' })
  "<a class=`"$lop`" href=`"$($b.tep)`" data-nhom=`"$($b.nhom.ma)`"$thuoc>$anh<div class=`"tin-the__chu`"><span class=`"tin-the__nhom`">$($b.nhom.ten)</span><$H>$(Ma-Html $b.tieuDe)</$H>$moDau<span class=`"tin-the__cuoi`"><time datetime=`"$($b.ngay)`">$(Ngay-Dep $b.ngay)</time><span class=`"tin-the__doc`">Đọc bài</span></span></div></a>"
}
# Hàng nhóm bài dưới đầu trang. Ở tin-tuc.html ($Trang để trống) thì js/tin-tuc.js lọc tại chỗ, ở trang bài viết thì dẫn về tin-tuc.html.
function Hang-Nhom([string]$Chon, [string]$Trang) {
  $muc = foreach ($n in @(@{ ma = ''; ten = 'Tất cả'; loi = '' }) + $script:NhomCo) {
    $dich = if ($n.ma) { "$Trang#$($n.ma)" } elseif ($Trang) { $Trang } else { '#tat-ca' }
    $thuoc = if ($Trang) { '' } else { " data-nhom=`"$($n.ma)`" data-loi=`"$(Ma-Html $n.loi)`"" }
    if ($n.ma -eq $Chon) { $thuoc += ' aria-current="true"' }
    "<li><a href=`"$dich`"$thuoc>$($n.ten)</a></li>"
  }
  '<nav class="nhom-tin" aria-label="Nhóm bài"><ul class="khung">' + ($muc -join '') + '</ul></nav>'
}
function Thay-Khoi([string]$Chu, [string]$Ten, [string]$Moi, [string]$Tep) {
  $dau = "<!--$Ten-->"; $cuoi = "<!--/$Ten-->"; $i = $Chu.IndexOf($dau); $j = $Chu.IndexOf($cuoi)
  if ($i -lt 0 -or $j -lt $i) { Canh-Bao $Tep "không thấy chỗ $dau ... $cuoi, bỏ qua phần này."; return $Chu }
  $Chu.Substring(0, $i + $dau.Length) + "`n" + $Moi.Trim("`n") + "`n" + $Chu.Substring($j)
}

# Trang của từng vùng dùng lại nội dung của index.html. Các chỗ đánh dấu trong trang:
#   <!--DUNG-CHUNG:THE sky sky-f1-->...    thẻ của các gói đó. "speedx1#wifi7": thẻ này nhận thêm id="wifi7" để thanh dưới nhảy tới
#   <!--DUNG-CHUNG:KM-->...                khối ưu đãi    <!--DUNG-CHUNG:NHA-->...   chọn gói theo căn nhà
#   <!--DUNG-CHUNG:DAU-->, <!--DUNG-CHUNG:CUOI-->   đầu trang, chân trang. Liên kết #muc giữ nguyên nếu trang có mục đó, không có thì về trang chủ.
function Chep-TrangVung([string]$Trang, [string]$Chu, [hashtable]$KhoiGoc, [string]$Tep) {
  foreach ($m in [regex]::Matches($Trang, '<!--(DUNG-CHUNG:THE ([a-z0-9 #-]+))-->')) {
    $cac = foreach ($g in $m.Groups[2].Value.Trim() -split ' +') {
      $ma, $id = $g -split '#', 2
      $the = [regex]::Match($Chu, "(?s)<article class=`"the[^`"]*`" data-goi=`"$ma`"[^>]*>.*?</article>")
      if (-not $the.Success) { Canh-Bao $Tep "index.html không có thẻ gói $ma."; continue }
      '        ' + $(if ($id) { $the.Value -replace '^<article ', "<article id=`"$id`" " } else { $the.Value })
    }
    # Khoản và lúc đóng phí ở từng khu vực do người tư vấn báo, nên hai trang này không ghi "khi bàn giao".
    $Trang = Thay-Khoi $Trang $m.Groups[1].Value (($cac -join "`n").Replace('thu một lần khi bàn giao', 'thu một lần')) $Tep
  }
  foreach ($k in @(@('KM', '(?s)  <section class="bang" id="km".*?</section>'), @('NHA', '(?s)        <div class="nha">.*?\n        </div>(?=\n)'))) {
    if (-not $Trang.Contains("<!--DUNG-CHUNG:$($k[0])-->")) { continue }
    $m = [regex]::Match($Chu, $k[1]); if ($m.Success) { $Trang = Thay-Khoi $Trang "DUNG-CHUNG:$($k[0])" $m.Value $Tep } else { Canh-Bao $Tep "không thấy khối $($k[0]) trong index.html." }
  }
  # Ba khối nói về hợp đồng, giấy tờ giống nhau ở hai trang: chỉ sửa ở trang Hà Nội, trang miền Bắc chép theo.
  $nguon = Join-Path $Goc $TrangVung[0]
  if ($Tep -ne $TrangVung[0] -and (Test-Path -LiteralPath $nguon)) {
    foreach ($m in [regex]::Matches((Doc-Tep $nguon), '(?s)<!--(VUNG:[A-Z-]+)-->\n(.*?)<!--/VUNG:')) { $Trang = Thay-Khoi $Trang $m.Groups[1].Value $m.Groups[2].Value.TrimEnd("`n") $Tep }
  }
  $co = @{}; foreach ($m in [regex]::Matches($Trang, ' id="([^"]+)"')) { $co[$m.Groups[1].Value] = 1 }
  foreach ($k in 'DAU', 'CUOI') {
    $moi = [regex]::Replace($KhoiGoc[$k], '<a [^>]*?href="#([^"]+)"[^>]*>', { param($m) if ($co[$m.Groups[1].Value] -or $m.Groups[1].Value -eq 'noi-dung') { $m.Value } else { $m.Value.Replace('href="#', 'href="index.html#') -replace ' data-neo="[^"]*"', '' } })
    $Trang = Thay-Khoi $Trang "DUNG-CHUNG:$k" $moi $Tep
  }
  $Trang = Dien-Gia $Trang $NoiMacDinh[$Tep]
  # Dòng mô tả hiện trên Google được gõ tay, nên chỉ nhắc khi giá trong đó không còn thấy ở trang.
  foreach ($m in [regex]::Matches([regex]::Match($Trang, '<meta name="description" content="([^"]*)"').Groups[1].Value, '\d[\d.]*đ')) {
    if ($Trang -notmatch ('data-gia-(?:min|tai)="[^"]*"[^>]*>' + [regex]::Escape($m.Value) + '<')) { Canh-Bao $Tep "dòng description ghi giá $($m.Value), bảng giá không còn giá đó." }
  }
  $Trang
}

function Cap-Nhat {
  $script:GOI = Doc-Goi; $script:LienKet = @(); $script:DaDoi = @()
  $chu = Dien-Gia (Doc-Tep (Join-Path $Goc 'index.html')) 'toan-quoc'
  $diaChi = [regex]::Match($chu, 'property="og:url" content="([^"]+)"').Groups[1].Value
  # Đầu trang và chân trang chỉ sửa ở index.html. Trang khác nhận bản chép, liên kết #muc đổi thành index.html#muc.
  $chung = @{}; $khoiGoc = @{}
  foreach ($k in 'DAU', 'CUOI') {
    $m = [regex]::Match($chu, "(?s)<!--DUNG-CHUNG:$k-->\n(.*?)<!--/DUNG-CHUNG:$k-->")
    if (-not $m.Success) { throw "index.html thiếu khối DUNG-CHUNG:$k" }
    $khoiGoc[$k] = $m.Groups[1].Value
    $chung[$k] = [regex]::Replace($khoiGoc[$k], '(<a [^>]*?href=")#(?!noi-dung)', '$1index.html#') -replace ' data-neo="[^"]*"', ''
  }

  $bai = @(Get-ChildItem -LiteralPath $ThuMucBai -Directory | Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName 'noi-dung.txt') } | Sort-Object Name | ForEach-Object {
    if ($_.Name -cnotmatch '^[a-z0-9-]+$') { Canh-Bao $_.Name 'tên thư mục chỉ được có chữ thường không dấu, số và dấu gạch ngang. Bỏ qua bài này.' } else { Doc-Bai $_ }
  })
  $bai = @($bai | Sort-Object @{ e = { $_.ngay }; Descending = $true }, @{ e = { $_.ma } }) # bài mới đứng đầu
  $hien = @($bai | Where-Object { -not $_.nhap })
  $script:NhomCo = @($NHOM | Where-Object { $ma = $_.ma; @($hien | Where-Object { $_.nhom.ma -eq $ma }).Count }) # nhóm chưa có bài thì không hiện

  # ----- Từng bài -----
  $mau = Doc-Tep (Join-Path $PSScriptRoot 'mau-bai-viet.html')
  foreach ($b in $bai) {
    $dau = "<meta name=`"description`" content=`"$(Ma-Html $b.moTa)`">`n<meta name=`"robots`" content=`"$(if ($b.nhap -or $b.anGoogle) { 'noindex' } else { 'max-image-preview:large' })`">`n"
    if ($diaChi) {
      $anh = "${diaChi}bai-viet/$($b.ma)/$($b.anh)"
      $dau += "<link rel=`"canonical`" href=`"$diaChi$($b.tep)`">`n"
      $dau += (@(@('og:type', 'article'), @('og:locale', 'vi_VN'), @('og:title', $b.tieuDe), @('og:description', $b.moTa), @('og:url', "$diaChi$($b.tep)"), @('og:image', $anh)) | ForEach-Object { "<meta property=`"$($_[0])`" content=`"$(Ma-Html $_[1])`">`n" }) -join ''
      $dau += '<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Article","headline":' + (Ma-Json $b.tieuDe) + ',"description":' + (Ma-Json $b.moTa) + ',"image":[' + (Ma-Json $anh) + '],"datePublished":' + (Ma-Json $b.ngay) + ',"author":{"@type":"Organization","name":' + (Ma-Json $TenTrang) + '},"inLanguage":"vi-VN"},{"@type":"BreadcrumbList","itemListElement":[' +
        ((@(@('Trang chủ', $diaChi), @('Tin tức', "${diaChi}tin-tuc.html"), @($b.tieuDe, "$diaChi$($b.tep)")) | ForEach-Object -Begin { $n = 0 } -Process { $n++; "{`"@type`":`"ListItem`",`"position`":$n,`"name`":$(Ma-Json $_[0]),`"item`":$(Ma-Json $_[1])}" }) -join ',') + "]}]}</script>`n"
    }
    # Bài cùng nhóm: 4 bài đứng ngay sau bài này, hết thì vòng lại từ đầu nhóm.
    $cung = @($hien | Where-Object { $_.nhom.ma -eq $b.nhom.ma }); $viTri = [array]::IndexOf(@($cung | ForEach-Object { $_.ma }), $b.ma)
    $lienQuan = @(for ($k = 1; $k -lt $cung.Count -and $k -le 4; $k++) { $cung[($viTri + $k + $cung.Count) % $cung.Count] })
    if ($lienQuan.Count -lt 4) { $lienQuan += @($hien | Where-Object { $_.nhom.ma -ne $b.nhom.ma } | Select-Object -First (4 - $lienQuan.Count)) }
    $laCamera = $b.nhom.ma -eq 'camera'
    $thay = @{
      NGUON = "$NhanDien bai-viet/$($b.ma)/noi-dung.txt. Đừng sửa tệp này: sửa noi-dung.txt rồi chạy tao-bai-viet.cmd."
      TIEU_DE_THE = (Ma-Html $b.tieuDe) + $(if ($b.tieuDe.Length -le 45) { " | $TenTrang" }) # Google cắt tiêu đề dài
      DAU_TRANG = $dau; DAU = $chung['DAU']; CUOI = $chung['CUOI']
      TIEU_DE = Ma-Html $b.tieuDe; NHOM = $b.nhom.ten; MA_NHOM = $b.nhom.ma; NGAY = Ngay-Dep $b.ngay; HANG_NHOM = Hang-Nhom $b.nhom.ma 'tin-tuc.html'
      HET_HAN = $(if ($b.hetHan) { "<p class=`"meo`" data-het-uu-dai=`"$($b.hetHan)`" hidden><b>Chương trình trong bài đã kết thúc ngày $(Ngay-Dep $b.hetHan).</b> Hãy nhắn Zalo hoặc gọi để hỏi ưu đãi đang có.</p>`n" } else { '' })
      MO_DAU = Dinh-Dang $b.ma $b.moDau
      ANH = $(if ($b.anh) { '<figure>' + (The-Anh $b.ma $b.anh $(if ($b.chuAnh) { $b.chuAnh } else { $b.tieuDe }) ' fetchpriority="high"') + $(if ($b.chuAnh) { "<figcaption>$(Ma-Html $b.chuAnh)</figcaption>" }) + "</figure>`n" } else { '' })
      TRONG_BAI = $(if ($b.muc.Count -ge 4) { '<nav class="trong-bai" aria-label="Các phần trong bài"><b>Trong bài này</b><ul>' + (($b.muc | ForEach-Object { "<li><a href=`"#$($_[0])`">$($_[1])</a></li>" }) -join '') + "</ul></nav>`n" } else { '' })
      NOI_DUNG = $b.html -join "`n"
      LOI_MOI = $(if ($laCamera) { '<b>Cần chọn camera và chỗ đặt?</b><p>Để lại số điện thoại, nói rõ nhà ở hay cửa hàng. Nhân viên gọi lại tư vấn loại phù hợp.</p>' } else { '<b>Chưa chắc nên chọn gói nào?</b><p>Để lại số điện thoại và phường, xã. Nhân viên tra hạ tầng rồi gọi lại báo gói, giá và tiền trả lần đầu.</p>' })
      NGUON_BAI = $(if ($b.nguon) { "<p class=`"nguon`">$($b.nguon)</p>" } else { '' })
      LOP_BEN = $(if ("$($b.html)" -match 'class="goi-ngan"') { ' ben--trung' }) # bài đã nêu gói thì điện thoại không lặp lại
      GOI = ($b.goi | ForEach-Object { Dong-Goi $b.ma $_ '' 'canh-bai' }) -join "`n"
      TIEU_DE_GOI = $(if ($laCamera) { 'Camera hợp với bài này' } else { 'Gói hợp với bài này' })
      GHI_GOI = $(if ($laCamera) { 'Giá thiết bị, chưa gồm công tại nhà và gói lưu Cloud.' } else { 'Giá mỗi tháng tại <b data-ten-vung>Toàn quốc</b>, đã gồm VAT, chưa gồm phí hòa mạng.' })
      LIEN_QUAN = ($lienQuan | ForEach-Object { The-Tin $_ }) -join "`n"
    }
    $trang = [regex]::Replace($mau, '\{\{([A-Z_]+)\}\}', { param($m) $thay[$m.Groups[1].Value] })
    Ghi-NeuKhac (Join-Path $Goc $b.tep) $trang
  }

  # ----- Trang tin tức: một lưới chung, bài mới đứng đầu. 13 bài đầu hiện sẵn (1 thẻ lớn, 12 thẻ nhỏ), khớp MOI_LAN trong js/tin-tuc.js -----
  $the = for ($i = 0; $i -lt $hien.Count; $i++) { The-Tin $hien[$i] 'h2' -Lon:($i -eq 0) -An:($i -ge 13) }
  $khoi = "<div class=`"luoi-tin`" data-luoi>`n" + ($the -join "`n") + "`n</div>"
  foreach ($t in 'tin-tuc.html', 'chinh-sach-bao-mat.html', '404.html') {
    $tep = Join-Path $Goc $t; $trang = Doc-Tep $tep
    foreach ($k in 'DAU', 'CUOI') {
      # 404.html hiện ra ở bất kỳ địa chỉ sai nào, kể cả /a/b/c, nên đường dẫn trong đó phải tính từ gốc web: "assets/..." thành "/assets/..."
      $khoiChung = if ($t -eq '404.html') { $chung[$k] -replace '(\s(?:href|src)=")(?![/#]|[a-z]+:)', '${1}/' } else { $chung[$k] }
      $trang = Thay-Khoi $trang "DUNG-CHUNG:$k" $khoiChung $t
    }
    if ($t -eq 'tin-tuc.html') { $trang = Thay-Khoi $trang 'NHOM-BAI' (Hang-Nhom '' '') $t; $trang = Thay-Khoi $trang 'DANH-SACH' $khoi $t }
    Ghi-NeuKhac $tep $trang
  }

  # ----- Trang của từng vùng -----
  foreach ($t in $TrangVung) {
    $tep = Join-Path $Goc $t
    if (Test-Path -LiteralPath $tep) { Ghi-NeuKhac $tep (Chep-TrangVung (Doc-Tep $tep) $chu $khoiGoc $t) } else { Canh-Bao $t 'chưa có trang này. Nếu đã bỏ trang thì gỡ tên nó khỏi $TrangVung ở đầu công cụ.' }
  }

  # ----- Khối tin ở trang chủ: bài mới có ảnh lớn, 5 bài kế tiếp -----
  if ($hien.Count) {
    $m = $hien[0]
    $tin = "<div class=`"tin-luoi`">`n<a class=`"tin-lon`" href=`"$($m.tep)`"$(Han $m)><span class=`"tin-anh`">" + (The-Anh $m.ma $m.anh '' ' loading="lazy"') + "</span><h3>$(Ma-Html $m.tieuDe)</h3><p>$(Ma-Html $m.moTa)</p><small>$(Ngay-Dep $m.ngay)</small></a>`n<div class=`"tin-ds`">`n" + (($hien | Select-Object -Skip 1 -First 5 | ForEach-Object { The-Nho $_ }) -join "`n") + "`n</div>`n</div>"
    Ghi-NeuKhac (Join-Path $Goc 'index.html') (Thay-Khoi $chu 'TIN-MOI' $tin 'index.html')
  }

  # ----- Liên kết trong bài phải có thật -----
  $trangCo = @{}
  foreach ($l in $script:LienKet) {
    $tep, $neo = $l[1] -split '#', 2; if (-not $tep) { continue }
    if (-not $trangCo.ContainsKey($tep)) { $duong = Join-Path $Goc $tep; $trangCo[$tep] = if (Test-Path -LiteralPath $duong) { Doc-Tep $duong } else { '' } }
    if (-not $trangCo[$tep]) { Canh-Bao $l[0] "liên kết tới $tep nhưng chưa có trang đó." }
    elseif ($neo -and -not $trangCo[$tep].Contains("id=`"$neo`"")) { Canh-Bao $l[0] "trang $tep không có phần #$neo." }
  }
  foreach ($m in [regex]::Matches(($chu -replace '(?s)<!--TIN-MOI-->.*?<!--/TIN-MOI-->'), 'href="(tin-[\w-]+\.html)')) { if (-not (Test-Path -LiteralPath (Join-Path $Goc $m.Groups[1].Value))) { Canh-Bao 'index.html' "liên kết tới $($m.Groups[1].Value) nhưng chưa có bài đó." } }

  # ----- Sơ đồ trang cho Google, chỉ tạo khi index.html đã có og:url -----
  if ($diaChi) {
    $dong = @("  <url><loc>$diaChi</loc></url>") + @($TrangVung | Where-Object { Test-Path -LiteralPath (Join-Path $Goc $_) } | ForEach-Object { "  <url><loc>$diaChi$_</loc></url>" }) + @("  <url><loc>${diaChi}tin-tuc.html</loc></url>") + @($hien | Where-Object { -not $_.anGoogle } | ForEach-Object { "  <url><loc>$diaChi$($_.tep)</loc><lastmod>$($_.ngay)</lastmod></url>" })
    Ghi-NeuKhac (Join-Path $Goc 'sitemap.xml') ("<?xml version=`"1.0`" encoding=`"UTF-8`"?>`n<urlset xmlns=`"http://www.sitemaps.org/schemas/sitemap/0.9`">`n" + ($dong -join "`n") + "`n</urlset>`n")
  }

  Write-Host "`nCó $($bai.Count) bài. Sáu bài đầu hiện ở trang chủ."
  foreach ($n in $script:NhomCo) { $ds = @($hien | Where-Object { $_.nhom.ma -eq $n.ma }); Write-Host "`n$($n.ten) ($($ds.Count))"; foreach ($b in $ds) { Write-Host "  $(Ngay-Dep $b.ngay)  $($b.tieuDe)" } }
  foreach ($b in @($bai | Where-Object { $_.nhap })) { Write-Host "  [ẩn] $($b.tieuDe)" }
  # Chỉ báo, không tự xóa.
  $ten = @($bai | ForEach-Object { $_.tep })
  Get-ChildItem -LiteralPath $Goc -Filter 'tin-*.html' -File | Where-Object { $ten -notcontains $_.Name -and (Doc-Tep $_.FullName).Contains("$NhanDien bai-viet/") } | ForEach-Object { Canh-Bao $_.Name 'bài gốc không còn trong bai-viet/. Nếu đã bỏ bài này thì xóa cả tệp này.' }
  if ($script:DaDoi.Count) { Write-Host "`nVừa ghi $($script:DaDoi.Count) trang:" -ForegroundColor Green; Write-Host ('  ' + ($script:DaDoi -join ', ')) } else { Write-Host "`nKhông có trang nào thay đổi." }
  if ($script:SoCanhBao) { Write-Host "`nCó $($script:SoCanhBao) chỗ cần xem lại (dòng có dấu !)." -ForegroundColor Yellow }
}

function Tao-BaiMoi([string]$Ten) {
  $ma = Ten-KhongDau $Ten
  if (-not $ma) { throw 'Tiêu đề phải có chữ hoặc số.' }
  $thuMuc = Join-Path $ThuMucBai $ma
  if (Test-Path -LiteralPath $thuMuc) { throw "Đã có bài ở thư mục bai-viet/$ma. Hãy đặt tiêu đề khác." }
  $mau = (Doc-Tep (Join-Path $PSScriptRoot 'mau-noi-dung.txt')).Replace('{{TIEU_DE}}', $Ten.Trim()).Replace('{{NGAY}}', (Get-Date).ToString('dd/MM/yyyy', [Globalization.CultureInfo]::InvariantCulture)).Replace('{{NHOM}}', (($NHOM | ForEach-Object { $_.ten }) -join ', '))
  $null = New-Item -ItemType Directory -Path $thuMuc -Force
  [IO.File]::WriteAllText((Join-Path $thuMuc 'noi-dung.txt'), ($mau -replace "`n", "`r`n"), (New-Object Text.UTF8Encoding($true)))
  $thuMuc
}

try {
  $null = New-Item -ItemType Directory -Path $ThuMucBai -Force
  $hoi = -not $TieuDe -and -not $CapNhat
  if ($hoi) {
    Write-Host 'VIẾT BÀI MỚI: gõ tiêu đề rồi nhấn Enter.'
    Write-Host 'CẬP NHẬT TRANG sau khi đã thêm ảnh và nội dung: để trống, nhấn Enter.'
    $TieuDe = Read-Host 'Tiêu đề'
  }
  if ("$TieuDe".Trim()) {
    $thuMuc = Tao-BaiMoi $TieuDe
    Write-Host "`nĐã tạo: $thuMuc" -ForegroundColor Green
    Write-Host '1. Viết nội dung vào noi-dung.txt.'
    Write-Host '2. Chép ảnh vào cùng thư mục, ảnh chính đặt tên anh-chinh.jpg.'
    Write-Host '3. Chạy lại tao-bai-viet.cmd, để trống tiêu đề.'
    if ($hoi) { Start-Process explorer.exe "`"$thuMuc`""; Start-Process notepad.exe "`"$(Join-Path $thuMuc 'noi-dung.txt')`"" }
  } else { Cap-Nhat }
} catch {
  Write-Host "`nLỗi: $($_.Exception.Message)" -ForegroundColor Red
  exit 1
}
