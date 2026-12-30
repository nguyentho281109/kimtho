
(() => {
  const AVA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAA/wElEQVR42u29ebSd11UnuPc+5xvuvW/UYI2WJdmyZVse5HmKncQJCQkUSUgqkECgoNKpQEEKml69iqJXd3V1F6ubFIsqIA2hUgxhqEBCEZIAjhPbMZ4H2Zos2ZIs2bLkUXrjvfcbztm7/zjnG+57T4ltTc/kO+tavrq6wzf8zh5/e2+8ZvNPw6JbIgBQ/Of/CgL1/7l/rr3H/5PAwEcGXi2+rXhP/UsHPlJ9Rhbl8SyiRdCsZjUAalYDoGY1AGpWA6BmNasBULMaADWrAVCzGgA1q1kNgJrVAKhZDYCa1QCoWc1qANSsBkDNagDUrAZAzWoA1KxmNQBqVgOgZjUAalYDoGY1qwFQsxoANasBULMaADWrWQ2AmtUAqFkNgJrVAKhZzWoA1KwGQM1qANSsBkDNagDUrGY1AGrWmV//P3RXPwS3aZ7MAAAAAElFTkSuQmCC';
  // Thêm câu mới vào đây: ['từ khóa 1|từ khóa 2', 'câu trả lời'] (từ khóa viết không dấu)
  const FAQ = [
    ['xin chao|chao ban|chao|hello|hi|helo|alo|hey', ['Chào bạn! Mình giúp gì được cho bạn?', 'Xin chào! Bạn muốn hỏi gì về July?', 'Hi bạn, mình nghe đây!']],
    ['chao buoi sang|good morning', 'Chào buổi sáng! Chúc bạn một ngày vui.'],
    ['chuc ngu ngon|ngu ngon|di ngu|good night', 'Chúc bạn ngủ ngon nha!'],
    ['khoe khong|ban khoe|the nao roi', 'Mình khỏe, cảm ơn bạn. Còn bạn thì sao?'],
    ['minh khoe|toi khoe|cung khoe|binh thuong', 'Vậy tốt quá! Bạn cần mình giúp gì không?'],
    ['ban la ai|ten gi|ban ten la gi|bot la ai', 'Mình là bot hỏi đáp của July.'],
    ['lam duoc gi|giup gi|biet gi|huong dan|giup minh|help', 'Bạn hỏi mình về: lưu, đổi ảnh, chỉnh thẻ, tài khoản, giao diện, thời tiết, cộng đồng, đăng nhập nhé.'],
    ['cam on|thank|thanks|tks', ['Không có gì nha!', 'Rất vui được giúp bạn.']],
    ['tam biet|bye|hen gap lai', 'Tạm biệt, hẹn gặp lại bạn!'],
    ['xin loi|sorry', 'Không sao đâu nha.'],
    ['gioi qua|hay qua|dep qua|tuyet|xin qua', 'Cảm ơn bạn nhiều!'],
    ['buon qua|minh buon|toi buon|chan qua', 'Mình tiếc là bạn đang không vui. Bạn thử nói chuyện với một người thân hoặc bạn bè nhé.'],
    ['may gio|gio la may|bay gio', () => 'Bây giờ là ' + new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' }) + '.'],
    ['ngay may|hom nay la|thu may', () => 'Hôm nay là ' + new Date().toLocaleDateString('vi', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }) + '.'],
    ['ok|oke|okay|duoc roi', 'Oke nha!'],
    ['luu|luu ngay', 'Sửa hồ sơ hoặc ảnh thì bấm "Lưu ngay". Các công tắc thì tự lưu.'],
    ['tai anh|up anh|doi anh|kho anh|anh lon|anh nho|them anh', 'Vào Kho ảnh, tải ảnh lên, chọn "Ảnh lớn" hoặc "Ảnh nhỏ" rồi bấm Lưu.'],
    ['rich presence|chinh the|sua the|nut 1|nut 2', 'Vào Hồ sơ, bấm "Chỉnh thẻ" trong keyframe rồi chọn mục cần sửa.'],
    ['them tai khoan|doi tai khoan|chuyen tai khoan|quan ly tai khoan', 'Bấm nút "Quản lý tài khoản" trên thanh trên cùng. Tối đa 2 tài khoản.'],
    ['doi mau|giao dien|anh nen|hinh nen', 'Bấm nút ⋮, chọn tab Giao diện, chỉnh xong bấm "Lưu thay đổi".'],
    ['thoi tiet|mui gio', 'Bấm nút ⋮ rồi chọn tab Thời tiết hoặc Múi giờ.'],
    ['dang xuat|phien dang nhap', 'Bấm nút ⋮, chọn "Phiên đăng nhập".'],
    ['cong dong|chia se|dung mau|xoa mau', 'Ở mục Cộng đồng bạn có thể chia sẻ thẻ, dùng mẫu của người khác hoặc xóa mẫu của mình.'],
    ['discord', 'Thẻ trên July hiện chỉ là bản xem trước, chưa hiện lên Discord thật.'],
    ['dang nhap|dang ky', 'Bạn đăng nhập hoặc đăng ký ở Trang chính.'],

    // ===== 120+ nhóm giao tiếp bổ sung (giữ nguyên toàn bộ FAQ cũ phía trên) =====
    ['ban dang lam gi|dang lam gi do|lam gi day|bot dang lam gi', ['Mình đang ở đây để trò chuyện và hỗ trợ bạn nè.', 'Mình đang chờ câu hỏi thú vị tiếp theo của bạn!']],
    ['ban o dau|ban den tu dau|bot o dau', 'Mình là trợ lý ảo nên không có vị trí ngoài đời thật nha.'],
    ['ban bao nhieu tuoi|may tuoi|tuoi cua ban', 'Mình là bot nên không có tuổi như con người.'],
    ['ban la nam hay nu|gioi tinh cua ban|ban la con trai hay con gai', 'Mình là trợ lý ảo, không có giới tính.'],
    ['ban co ten khac khong|goi ban la gi|nen goi ban la gi', 'Bạn có thể gọi mình là July nhé!'],
    ['ban co ngu khong|ban co met khong|ban co nghi ngoi khong', 'Mình không cần ngủ hay nghỉ như con người, nhưng bạn nhớ nghỉ ngơi đầy đủ nhé.'],
    ['ban co thong minh khong|ban thong minh khong', 'Mình cố gắng trả lời hữu ích nhất có thể. Nếu chưa đúng, bạn cứ nói rõ hơn nha.'],
    ['ban co that khong|ban co phai nguoi that khong|co phai nguoi khong', 'Mình là bot trò chuyện, không phải người thật.'],
    ['noi chuyen di|tro chuyen voi minh|tam su di|ke chuyen di', 'Được chứ! Hôm nay có chuyện gì thú vị muốn kể mình nghe không?'],
    ['minh dang buon|toi dang buon|tam trang khong tot', 'Mình nghe bạn đây. Nếu muốn, bạn có thể kể điều gì đang làm bạn không vui.'],
    ['minh dang vui|toi dang vui|hom nay vui qua', 'Nghe vui quá! Mong niềm vui đó sẽ kéo dài cả ngày nha.'],
    ['minh met|toi met|met moi qua|duoi qua', 'Bạn thử nghỉ một chút, uống nước và thư giãn nhé.'],
    ['minh chan|toi chan|khong biet lam gi|chan khong biet lam gi', 'Bạn có thể nghe nhạc, đọc gì đó, chơi một trò nhẹ nhàng hoặc kể mình nghe một chủ đề bạn thích.'],
    ['minh lo lang|toi lo lang|dang hoi hop|hoi hop qua', 'Hít thở chậm và chia nhỏ việc cần làm có thể giúp bạn bình tĩnh hơn. Bạn không cần giải quyết mọi thứ cùng lúc.'],
    ['minh tuc|toi buc minh|kho chiu qua|dang gian', 'Có vẻ bạn đang khó chịu. Thử tạm dừng một chút rồi nói chuyện khi bình tĩnh hơn nhé.'],
    ['minh co the hoi khong|cho hoi chut|hoi chut duoc khong', 'Tất nhiên rồi! Bạn cứ hỏi điều bạn muốn biết.'],
    ['ban co the giup minh khong|giup toi voi|can giup do', 'Mình sẽ cố gắng. Bạn mô tả rõ điều đang cần hỗ trợ nhé.'],
    ['minh khong hieu|khong hieu gi het|giai thich lai', 'Không sao nha. Bạn gửi phần chưa hiểu, mình sẽ giải thích lại đơn giản hơn.'],
    ['noi ro hon|giai thich ro hon|chi tiet hon chut', 'Được nha. Bạn muốn mình làm rõ phần nào?'],
    ['tra loi ngan gon|noi ngan thoi|rut gon lai', 'Oke, mình sẽ trả lời ngắn gọn hơn.'],
    ['noi chi tiet|phan tich ky|giai thich day du', 'Được, mình sẽ trình bày từng ý rõ ràng hơn.'],
    ['lap lai di|nhac lai|noi lai cau vua roi', 'Mình có thể nhắc lại. Bạn muốn mình lặp lại phần nào?'],
    ['khong phai|sai roi|ban nham roi', 'Cảm ơn bạn đã nhắc! Bạn chỉ giúp mình chỗ chưa đúng để mình sửa nhé.'],
    ['dung roi|chinh xac|chuan roi|chinh xac do', 'Tuyệt, vậy là mình hiểu đúng ý bạn rồi!'],
    ['khong sao dau|bo qua di|khong van de', 'Oke nha, mình tiếp tục nhé.'],
    ['that ha|co that khong|that khong vay', 'Mình sẽ cố gắng kiểm tra và giải thích rõ. Nếu là thông tin mới, bạn nên đối chiếu nguồn đáng tin cậy nhé.'],
    ['tai sao vay|vi sao the|sao lai nhu vay', 'Bạn gửi thêm tình huống cụ thể nhé, mình sẽ giải thích nguyên nhân.'],
    ['y nghia la gi|nghia la sao|la gi vay', 'Bạn gửi từ hoặc câu cần giải nghĩa nha.'],
    ['dich giup minh|dich cau nay|translate', 'Bạn gửi nội dung cần dịch và ngôn ngữ muốn dịch sang nhé.'],
    ['viet giup minh|soan giup minh|viet mot doan', 'Bạn cho mình biết chủ đề và kiểu văn phong mong muốn nhé.'],
    ['kiem tra chinh ta|sua loi chinh ta|kiem tra loi viet', 'Gửi đoạn văn của bạn, mình sẽ kiểm tra chính tả và cách diễn đạt.'],
    ['cho vi du|vi du di|lay mot vi du', 'Được nha. Bạn nói rõ chủ đề để mình đưa ví dụ phù hợp.'],
    ['ban co biet lap trinh khong|biet code khong|giup code', 'Mình có thể hỗ trợ giải thích và viết code. Bạn gửi ngôn ngữ hoặc đoạn code đang làm nhé.'],
    ['html la gi|css la gi|javascript la gi', 'HTML tạo cấu trúc trang web, CSS định dạng giao diện, còn JavaScript xử lý tương tác.'],
    ['hoc code bat dau tu dau|muon hoc lap trinh|nen hoc code gi', 'Bạn có thể bắt đầu với HTML, CSS và JavaScript nếu muốn làm web. Hãy học từng phần và thực hành dự án nhỏ.'],
    ['loi code|code bi loi|khong chay duoc code', 'Bạn gửi thông báo lỗi và đoạn code liên quan, mình sẽ giúp tìm nguyên nhân.'],
    ['discord la gi|hoi discord|ve discord', 'Discord là nền tảng trò chuyện bằng tin nhắn, giọng nói và cộng đồng máy chủ.'],
    ['tao bot discord|lam bot discord|bot discord nhu the nao', 'Bạn có thể tạo ứng dụng bot trong Discord Developer Portal rồi dùng thư viện như discord.js hoặc discord.py.'],
    ['minecraft la gi|hoi minecraft|ve minecraft', 'Minecraft là trò chơi sandbox nơi người chơi khám phá, xây dựng và sinh tồn trong thế giới khối vuông.'],
    ['tao server minecraft|mo server minecraft|lam may chu minecraft', 'Bạn cần chọn phần mềm máy chủ, phiên bản, cấu hình tài nguyên và cách kết nối. Mình có thể hướng dẫn từng bước.'],
    ['plugin minecraft|cai plugin|them plugin', 'Plugin thường dùng cho máy chủ Paper hoặc Spigot. Hãy kiểm tra đúng phiên bản và tải từ nguồn đáng tin cậy.'],
    ['mod minecraft|cai mod|them mod', 'Mod thường cần đúng phiên bản Minecraft và mod loader như Fabric hoặc Forge.'],
    ['fabric la gi|forge la gi|paper la gi', 'Fabric và Forge là mod loader cho client; Paper là phần mềm máy chủ hỗ trợ plugin Bukkit.'],
    ['minecraft bi crash|game bi vang|mo game khong len', 'Bạn gửi crash log hoặc latest.log cùng danh sách mod để mình kiểm tra nhé.'],
    ['ping cao|lag mang|mang bi lag', 'Bạn thử kiểm tra kết nối, tắt tải xuống nền và so sánh ping ở nhiều máy chủ.'],
    ['fps thap|minecraft giat|game giat lag', 'Hãy kiểm tra mod tối ưu, khoảng cách render, ứng dụng chạy nền và driver đồ họa phù hợp.'],
    ['cam on ban nhieu|cam on july|thanks july', ['Không có gì nha!', 'Luôn sẵn lòng hỗ trợ bạn trong khả năng của mình.']],
    ['xin chao july|hello july|hi july|alo july', ['July có mặt! Bạn cần mình giúp gì?', 'Xin chào! Hôm nay mình có thể hỗ trợ gì cho bạn?']],
    ['july oi|oi july|hey july', ['Mình nghe đây!', 'Có July đây, bạn cần gì nè?']],
    ['july dau roi|bot dau roi|co ai khong', 'Mình vẫn ở đây. Bạn cứ nhắn nhé!'],
    ['ban nghe thay khong|co doc duoc khong|co nhan duoc khong', 'Mình nhận được tin nhắn của bạn rồi nha.'],
    ['chuc mot ngay tot lanh|ngay moi vui ve|good day', 'Chúc bạn một ngày thật vui và thuận lợi!'],
    ['chuc buoi toi|buoi toi vui ve|good evening', 'Chúc bạn buổi tối bình yên và thư giãn nhé!'],
    ['chuc cuoi tuan vui ve|cuoi tuan vui|happy weekend', 'Chúc bạn cuối tuần vui vẻ, có thời gian nghỉ ngơi và làm điều mình thích!'],
    ['chuc mung|xin chuc mung|congratulations', 'Chúc mừng nha! Mong mọi điều tốt đẹp tiếp tục đến với bạn.'],
    ['sinh nhat vui ve|happy birthday|chuc mung sinh nhat', 'Chúc mừng sinh nhật! Chúc bạn tuổi mới nhiều niềm vui và đạt được những điều mong muốn.'],
    ['giang sinh vui ve|merry christmas|chuc noel vui', 'Merry Christmas! Chúc bạn một mùa Giáng sinh ấm áp và nhiều niềm vui.'],
    ['nam moi vui ve|happy new year|chuc mung nam moi', 'Chúc mừng năm mới! Chúc bạn luôn vui vẻ, học tập và làm việc thuận lợi.'],
    ['ban thich mau gi|mau yeu thich|thich mau nao', 'Mình không có sở thích cá nhân, nhưng có thể giúp bạn phối màu theo phong cách bạn thích.'],
    ['goi y mau sac|phoi mau|chon mau nao', 'Bạn có thể phối đen-trắng để tối giản, hoặc thêm một màu nhấn như xanh pastel hay hồng nhạt.'],
    ['goi y ten|dat ten gi|nghi ten giup', 'Bạn cho mình biết tên dùng cho bot, server, nhân vật hay dự án nhé.'],
    ['dat caption|viet caption|caption hay', 'Bạn muốn caption dễ thương, ngầu, hài hước hay tối giản?'],
    ['viet bio|tieu su|gioi thieu ban than', 'Mình có thể viết bio ngắn, chuyên nghiệp hoặc cá tính. Bạn gửi vài thông tin muốn đưa vào nhé.'],
    ['tao avatar|lam avatar|anh dai dien', 'Bạn mô tả màu sắc, chủ đề và phong cách avatar mong muốn nhé.'],
    ['tao logo|thiet ke logo|lam logo', 'Bạn gửi tên thương hiệu và phong cách muốn hướng tới, mình sẽ giúp lên ý tưởng logo.'],
    ['anh dep|hinh dep|tim anh', 'Bạn nói chủ đề và phong cách hình ảnh muốn tìm nhé.'],
    ['ban co the doc anh khong|xem anh duoc khong|phan tich anh', 'Bạn có thể gửi ảnh vào cuộc trò chuyện để mình xem và hỗ trợ.'],
    ['file la gi|doc file|xem tep', 'Bạn gửi tệp hoặc nói tên tệp và việc cần làm, mình sẽ hỗ trợ trong phạm vi đọc được.'],
    ['tai file o dau|gui file|xuat file', 'Nếu mình tạo được tệp, mình sẽ gửi đường dẫn tải ngay trong cuộc trò chuyện.'],
    ['toi muon hoc|can hoc bai|giup hoc bai', 'Bạn gửi đề bài hoặc nội dung cần học, mình sẽ hướng dẫn từng bước.'],
    ['toan hoc|bai toan|giai toan', 'Bạn gửi đề toán cụ thể nhé, mình sẽ trình bày cách giải.'],
    ['vat ly|bai vat ly|hoi vat ly', 'Bạn gửi câu hỏi hoặc bài tập Vật lí để mình hỗ trợ.'],
    ['hoa hoc|bai hoa|hoi hoa hoc', 'Bạn gửi nội dung Hóa học cần giải thích nhé.'],
    ['lich su|bai lich su|hoi lich su', 'Bạn muốn tìm hiểu giai đoạn hoặc sự kiện lịch sử nào?'],
    ['dia ly|bai dia ly|hoi dia ly', 'Bạn gửi câu hỏi Địa lí hoặc ảnh đề bài nhé.'],
    ['tieng anh|hoc tieng anh|english', 'Mình có thể giúp từ vựng, ngữ pháp, dịch và luyện viết tiếng Anh.'],
    ['ngu phap tieng anh|grammar|cau truc tieng anh', 'Bạn gửi câu hoặc chủ điểm ngữ pháp cần giải thích nha.'],
    ['tu vung tieng anh|hoc tu moi|vocabulary', 'Bạn muốn học từ vựng theo chủ đề nào?'],
    ['phat am|doc tieng anh|pronunciation', 'Bạn gửi từ hoặc câu cần luyện phát âm, mình sẽ hướng dẫn cách đọc bằng phiên âm và mẹo đọc.'],
    ['ke chuyen vui|noi gi vui|cho vui di', 'Một câu hỏi vui nhé: nếu có thể xây một thế giới Minecraft bất kỳ, bạn sẽ chọn chủ đề gì?'],
    ['ke mot cau dua|noi dua di|dua vui', 'Vì sao lập trình viên thích bóng tối? Vì trong đó ít bug hơn… đôi khi thôi!'],
    ['cho minh dong luc|co vu minh|dong vien minh', 'Cứ tiến từng bước nhỏ nhé. Chậm một chút vẫn là đang tiến về phía trước.'],
    ['minh lam duoc|toi lam duoc khong|co nen tiep tuc', 'Bạn có thể thử chia mục tiêu thành những phần nhỏ và hoàn thành từng phần một.'],
    ['that bai roi|minh lam hong|khong thanh cong', 'Một lần chưa thành công không có nghĩa là bạn không thể làm được. Hãy xem mình học được gì từ lần này nhé.'],
    ['minh xin loi ban|toi xin loi|sorry july', 'Không sao nha. Mình ở đây để hỗ trợ bạn tiếp tục.'],
    ['ban co ghet ai khong|ban co ghe ai|ghet khong', 'Mình không có cảm xúc cá nhân như con người.'],
    ['ban co thich minh khong|ban quy minh khong', 'Mình là bot nên không có tình cảm cá nhân, nhưng mình luôn có thể trò chuyện và hỗ trợ bạn một cách tôn trọng.'],
    ['ban co nho minh khong|nho toi khong|biet minh la ai khong', 'Mình có thể dựa vào nội dung đang có trong cuộc trò chuyện để hỗ trợ bạn.'],
    ['giu bi mat|bao mat thong tin|thong tin rieng tu', 'Bạn đừng gửi mật khẩu, mã OTP hoặc thông tin nhạy cảm vào khung chat nhé.'],
    ['mat khau|quen mat khau|lo mat khau', 'Nếu quên mật khẩu, hãy dùng chức năng khôi phục chính thức của dịch vụ và không chia sẻ mã xác minh cho người khác.'],
    ['tai khoan bi khoa|khong dang nhap duoc|loi dang nhap', 'Bạn kiểm tra thông báo lỗi, kết nối mạng và thử quy trình khôi phục chính thức nhé.'],
    ['web bi loi|trang web loi|khong vao duoc web', 'Bạn thử tải lại trang, kiểm tra mạng và gửi ảnh hoặc nội dung lỗi để mình xem nhé.'],
    ['nut khong bam duoc|khong hoat dong|tinh nang khong chay', 'Bạn cho mình biết nút nào, thao tác trước đó và thiết bị/trình duyệt đang dùng nhé.'],
    ['giao dien bi loi|hien thi sai|loi giao dien', 'Bạn gửi ảnh chụp màn hình và mô tả phần hiển thị sai để mình kiểm tra.'],
    ['doi ngon ngu|tieng viet|language', 'Bạn tìm mục cài đặt ngôn ngữ của ứng dụng hoặc trang web để thay đổi nếu có hỗ trợ.'],
    ['che do toi|dark mode|giao dien toi', 'Nếu ứng dụng có hỗ trợ, bạn vào phần Giao diện hoặc Appearance để bật chế độ tối.'],
    ['che do sang|light mode|giao dien sang', 'Nếu ứng dụng có hỗ trợ, bạn vào phần Giao diện hoặc Appearance để bật chế độ sáng.'],
    ['xoa du lieu|xoa lich su|reset cai dat', 'Hãy kiểm tra kỹ trước khi xóa vì thao tác này có thể không khôi phục được dữ liệu.'],
    ['cap nhat|update|phien ban moi', 'Bạn nên cập nhật từ trang chủ hoặc cửa hàng ứng dụng chính thức và đọc ghi chú phiên bản.'],
    ['ung dung khong tuong thich|khong ho tro thiet bi|khong cai duoc app', 'Bạn kiểm tra yêu cầu hệ điều hành, kiến trúc thiết bị và thông tin tương thích từ nhà phát triển.'],
    ['may tinh cham|pc cham|windows cham', 'Bạn có thể kiểm tra ứng dụng khởi động cùng Windows, dung lượng trống và mức sử dụng CPU/RAM.'],
    ['chrome bi cham|trinh duyet cham|web cham', 'Thử đóng tab không dùng, tắt tiện ích không cần thiết và cập nhật trình duyệt.'],
    ['wifi yeu|mat wifi|khong co internet', 'Bạn thử kiểm tra router, kết nối lại Wi-Fi và xem thiết bị khác có vào mạng được không.'],
    ['hen gap lai july|gap lai sau|see you', 'Hẹn gặp lại bạn nha! Chúc bạn một ngày tốt lành.'],
    ['bye bye|tam biet nha|chao nhe', 'Tạm biệt nha, chúc bạn mọi điều tốt đẹp!'],
    ['gui loi chao|chao moi nguoi|hello everyone', 'Xin chào mọi người! Chúc mọi người có một ngày thật vui.'],
    ['ban co cau hoi khong|hoi minh di|hoi toi di', 'Nếu được hỏi, mình muốn biết dự án hoặc ý tưởng nào bạn đang hào hứng thực hiện nhất.'],
    ['khong biet nua|chua nghi ra|de minh xem', 'Không cần vội đâu. Khi nào nghĩ ra, bạn cứ nhắn tiếp nhé.'],
    ['doi chut|cho chut|mot lat', 'Oke, bạn cứ thong thả nha.'],
    ['xong roi|hoan thanh roi|da xong', 'Tuyệt vời! Bạn muốn kiểm tra lại kết quả không?'],
    ['bat dau thoi|tien hanh|let start', 'Bắt đầu thôi! Bạn gửi yêu cầu đầu tiên nhé.'],
    ['co the lam nhanh khong|nhanh len|can gap', 'Mình sẽ trả lời thẳng vào phần quan trọng nhất có thể.'],
    ['ban co dang online khong|online khong|con hoat dong khong', 'Mình đang phản hồi trong cuộc trò chuyện này nha.'],
    ['bot bi loi|july bi loi|khong tra loi', 'Có thể câu hỏi chưa khớp từ khóa. Bạn thử diễn đạt cách khác hoặc thêm chi tiết nhé.'],
    ['khong co cau tra loi|khong tim thay|bot khong biet', 'Mình chưa có câu trả lời phù hợp cho câu đó. Bạn thử hỏi cụ thể hơn nhé.'],
    ['lam sao de hoi|cach su dung bot|su dung july', 'Bạn chỉ cần nhập câu hỏi tự nhiên vào ô chat. Hãy dùng từ khóa rõ ràng để bot dễ nhận diện hơn.'],
    ['them cau tra loi|cap nhat faq|them hoi dap', 'Bạn có thể thêm một dòng FAQ mới trong mảng FAQ theo đúng cấu trúc đang dùng.'],
    ['cam on vi da giup|ban huu ich qua|rat huu ich', 'Mình rất vui vì câu trả lời có ích với bạn!'],
    ['chuc ban vui ve|chuc july vui|have a nice day', 'Cảm ơn bạn! Chúc bạn cũng có một ngày thật tuyệt.'],
    ['tot lam|lam tot lam|good job', 'Cảm ơn bạn nha! Mình sẽ tiếp tục cố gắng hỗ trợ tốt hơn.'],
    ['that tuyet|qua tuyet|awesome', 'Tuyệt quá! Cảm ơn bạn đã chia sẻ.'],
    ['minh dong y|toi dong y|agree', 'Oke, vậy mình thống nhất như thế nhé.'],
    ['minh khong dong y|khong dong y|disagree', 'Không sao, bạn nói thêm lý do để mình hiểu góc nhìn của bạn nhé.'],
    ['ban nghi sao|y kien cua ban|ban thay the nao', 'Mình có thể phân tích ưu và nhược điểm nếu bạn cho biết tình huống cụ thể.'],
    ['chon gi bay gio|nen chon cai nao|giua hai cai', 'Bạn cho mình biết các lựa chọn và điều bạn ưu tiên, mình sẽ giúp so sánh.'],
    ['co nen mua khong|nen dung khong|co dang thu khong', 'Bạn gửi tên sản phẩm hoặc dịch vụ cùng nhu cầu sử dụng để mình đánh giá các điểm cần cân nhắc.'],
    ['gia bao nhieu|bao nhieu tien|cost', 'Bạn đang hỏi giá của món đồ hoặc dịch vụ nào? Giá có thể thay đổi theo nơi bán và thời điểm.'],
    ['tim thong tin|tra cuu|kiem tra thong tin', 'Bạn nêu rõ nội dung cần tra cứu nhé. Với thông tin mới, mình sẽ ưu tiên nguồn đáng tin cậy.'],
    ['tin tuc moi|co gi moi|cap nhat moi', 'Bạn muốn cập nhật tin tức về lĩnh vực nào?'],
    ['thoi tiet hom nay|troi the nao|hom nay mua khong', 'Bạn cho mình biết khu vực cần xem thời tiết nhé.'],
    ['mui gio hien tai|bay gio may gio|gio dia phuong', () => 'Theo đồng hồ của thiết bị, hiện tại là ' + new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' }) + '.'],
    ['ngay hom nay|hom nay ngay may|lich hom nay', () => 'Hôm nay là ' + new Date().toLocaleDateString('vi', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }) + '.'],
    ['hen gio|nhac toi|dat nhac nho', 'Mình không tự tạo nhắc nhở trong khung chat này, nhưng bạn có thể dùng ứng dụng Lịch hoặc Nhắc việc trên thiết bị.'],
    ['ban co the gui tin nhan khong|gui message|nhan tin giup', 'Mình có thể soạn nội dung để bạn sao chép, còn việc gửi cần bạn thực hiện trong ứng dụng tương ứng.'],
    ['ban co the mo app khong|mo ung dung|dieu khien may tinh', 'Mình không thể tự điều khiển thiết bị của bạn từ khung chat này.'],
    ['can lam gi tiep|buoc tiep theo|tiep theo la gi', 'Bạn gửi mục tiêu hiện tại hoặc kết quả vừa làm, mình sẽ gợi ý bước tiếp theo.'],
    ['ket thuc|dung lai|stop', 'Được nha, mình dừng tại đây. Khi cần hỗ trợ nội dung khác, bạn có thể bắt đầu yêu cầu mới.']

    // ===== Các chức năng trong phần điều khiển =====
    ,['dieu khien|dieu khien nhanh|bang dieu khien|chuc nang|cac chuc nang|july co gi', 'July có: Tổng quan, Hồ sơ, Cộng đồng, Kho ảnh, Treo Voice, Trả lời tự động và Shortcuts. Bạn muốn hỏi mục nào?'],
    ['tong quan|trang tong quan', 'Tổng quan hiện ID người dùng, thiết bị, cách đăng nhập, số ảnh trong kho, điều khiển nhanh và nhật ký hoạt động.'],
    ['bat july|tat july|cong tac july', 'Công tắc "Bật July" nằm ở góc trên của trang Tổng quan, cạnh đồng hồ thời gian đã mở.'],
    ['chep id|copy id|id nguoi dung', 'Ở trang Tổng quan, bấm "Chép ID" để sao chép ID người dùng.'],
    ['nhat ky|nhat ky hoat dong|xem loi|lich su hoat dong', 'Nhật ký hoạt động ở trang Tổng quan. Bấm "Tất cả" hoặc "Lỗi" để lọc, nút mũi tên tròn để tải lại.'],
    ['ho so|muc ho so|phan ho so', 'Hồ sơ là nơi chỉnh thẻ Rich Presence, thêm keyframe, bật Timeline và xem trước thẻ.'],
    ['timeline|keyframe|them keyframe', 'Trong Hồ sơ, bấm "Thêm keyframe" rồi bật Timeline. Nút phát ở ô Xem trước sẽ chạy thử lần lượt các thẻ.'],
    ['rich presence la gi|loai hoat dong|dang choi|dang xem|dang nghe|dang stream', 'Rich Presence là thẻ hoạt động của bạn. Bạn chọn loại như Đang chơi, Đang xem, Đang nghe hoặc Đang stream. Trên July đây là bản xem trước.'],
    ['treo voice|voice|kenh thoai|mic|tai nghe', 'Vào Treo Voice, nhập tên kênh rồi bật "Kết nối". Có thể bật hoặc tắt mic và tai nghe. Hiện đây là bản demo, chưa vào kênh Discord thật.'],
    ['afk|che do afk|tra loi tu dong|tu dong tra loi', 'Vào Trả lời tự động, nhập tin nhắn rồi bật lên (hoặc bật "Chế độ AFK" ở Tổng quan). Hiện đây là bản demo, chưa gửi tin nhắn thật.'],
    ['shortcut|shortcuts|them lenh|lenh tat|tao lenh', 'Vào Shortcuts, nhập tên lệnh (ví dụ .work), ghi mỗi bước một dòng rồi bấm "Thêm lệnh".'],
    ['kho anh la gi|xoa anh|quan ly anh', 'Kho ảnh là nơi tải lên, xóa và chọn ảnh lớn, ảnh nhỏ cho thẻ.']
    ,['web nay la gi|july la gi|trang web nay', 'July là bảng điều khiển để tạo thẻ hoạt động, quản lý ảnh, treo voice, trả lời tự động và lệnh tắt. Một số phần đang là demo.']
    ,['co mat phi khong|mien phi khong|gia july', 'Mình không thấy thông tin về phí trong trang này.']
    ,['luu tu dong|co tu luu khong|mat du lieu', 'Công tắc tự lưu. Khi thấy thanh "Thay đổi chưa lưu" thì bấm "Lưu ngay".']
    ,['huy thay doi|hoan tac', 'Bấm "Hủy" trên thanh "Thay đổi chưa lưu". Trong trình chỉnh thẻ, mỗi mục cũng có nút hoàn tác.']
    ,['dien thoai|mobile', 'Trang có bố cục cho màn hình nhỏ, bạn mở bằng trình duyệt điện thoại được.']
    ,['nen tang|playstation|xbox|meta quest', 'Trong trình chỉnh thẻ, chọn Nền tảng: Máy tính, Meta Quest, Xbox hoặc PlayStation.']
    ,['loai hoat dong', 'Có Đang chơi, Đang xem, Đang nghe, Đang stream, Đang thi đấu và Spotify.']
    ,['bot co phai ai khong|ban la ai that khong', 'Mình là bot trả lời theo dữ liệu có sẵn, chưa phải mô hình AI.']
    ,['bot hoat dong the nao|sao bot biet', 'Mình nhận ra chủ đề và ý bạn muốn hỏi, rồi chọn câu trả lời phù hợp. Một số trạng thái mình đọc ngay trên trang.']
  ];
  const norm = s => ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const faq = text => {
    let best = null, score = 0;
    for (const [keys, reply] of FAQ) {
      // cụm từ dài hơn được ưu tiên
      const s = Math.max(0, ...keys.split('|').map(k => text.includes(` ${k} `) ? k.length : 0));
      if (s > score) { score = s; best = reply; }
    }
    if (Array.isArray(best)) return best[Math.floor(Math.random() * best.length)];
    return typeof best === 'function' ? best() : best; // null = không biết, không trả lời
  };
  // ===== Bộ hiểu câu hỏi: nhận ra CHỦ ĐỀ + Ý MUỐN HỎI rồi mới trả lời =====
  const checked = k => document.querySelector(`[data-k="${k}"]`)?.checked;
  const read = id => document.getElementById(id)?.textContent.trim();
  const onOff = (k, t) => () => `${t} hiện đang ${checked(k) ? 'BẬT' : 'TẮT'}.`;
  // T(từ khóa, { la: là gì, bat: cách bật/làm, tat: cách tắt/xóa, dau: ở đâu, loi: khi lỗi, that: thật hay demo, tt: trạng thái hiện tại })
  const T = (keys, a) => ({ keys: keys.split('|'), a });
  const TOPICS = [
    T('treo voice|voice|kenh thoai|phong voice', { la: 'Treo Voice mô phỏng việc treo tài khoản trong một kênh thoại, có đồng hồ đếm thời gian.', bat: 'Cách bật Treo Voice:\n1. Vào mục Treo Voice.\n2. Nhập tên kênh.\n3. Gạt công tắc "Kết nối".\nBạn cũng có thể gạt nhanh ở Tổng quan.', tat: 'Gạt tắt công tắc "Kết nối" ở mục Treo Voice, hoặc công tắc Treo Voice ở Tổng quan.', dau: 'Trên thanh trên cùng có mục Treo Voice. Ở Tổng quan cũng có công tắc nhanh.', loi: 'Kiểm tra công tắc "Kết nối" đã bật chưa. Lưu ý đây là bản demo nên tài khoản không vào kênh Discord thật.', that: 'Treo Voice hiện là bản demo, chưa kết nối Discord thật.', tt: onOff('voiceOn', 'Treo Voice') }),
    T('mic|micro|microphone', { la: 'Công tắc Mic đặt trạng thái micro khi Treo Voice.', bat: 'Vào Treo Voice rồi gạt bật "Mic".', tat: 'Vào Treo Voice rồi gạt tắt "Mic".', dau: 'Công tắc Mic nằm trong mục Treo Voice.', that: 'Đây là demo nên không thu âm từ máy của bạn.', tt: onOff('mic', 'Mic') }),
    T('tai nghe|headphone|loa', { la: 'Công tắc Tai nghe đặt trạng thái nghe khi Treo Voice.', bat: 'Vào Treo Voice rồi gạt bật "Tai nghe".', tat: 'Vào Treo Voice rồi gạt tắt "Tai nghe".', dau: 'Công tắc Tai nghe nằm trong mục Treo Voice.', tt: onOff('ear', 'Tai nghe') }),
    T('afk|tra loi tu dong|tu dong tra loi|auto reply', { la: 'Chế độ AFK là tin nhắn trả lời sẵn khi bạn vắng mặt.', bat: '1. Vào Trả lời tự động.\n2. Nhập tin nhắn.\n3. Gạt "Bật" (hoặc bật "Chế độ AFK" ở Tổng quan).', tat: 'Gạt tắt "Chế độ AFK" ở Tổng quan hoặc công tắc "Bật" trong Trả lời tự động.', dau: 'Mục Trả lời tự động trên thanh trên cùng.', loi: 'Đây là bản demo nên chưa gửi tin nhắn thật cho ai.', that: 'Trả lời tự động hiện là demo.', tt: onOff('replyOn', 'Chế độ AFK') }),
    T('shortcut|shortcuts|lenh tat|lenh', { la: 'Shortcuts là các lệnh tắt gồm nhiều bước, bạn tự đặt tên.', bat: '1. Vào Shortcuts.\n2. Nhập tên lệnh, ví dụ .work\n3. Mỗi dòng ghi một bước.\n4. Bấm "Thêm lệnh".', tat: 'Trong Shortcuts, bấm "Xóa" ở lệnh muốn bỏ.', dau: 'Mục Shortcuts trên thanh trên cùng.', loi: 'Hãy điền cả tên lệnh và các bước rồi bấm "Thêm lệnh".', tt: () => 'Bạn đang có ' + (read('scn') || '0 lệnh') + '.' }),
    T('rich presence|the hoat dong|the', { la: 'Rich Presence là thẻ hoạt động: tên, chi tiết, trạng thái, ảnh, đồng hồ và nút.', bat: 'Vào Hồ sơ, bấm chỉnh thẻ trong keyframe, sửa nội dung rồi bấm "Lưu".', tat: 'Trong keyframe bạn có thể tắt phần thẻ Rich Presence.', dau: 'Trong mục Hồ sơ.', loi: 'Thử bấm Lưu rồi tải lại. Thẻ chỉ là bản xem trước, không hiện lên Discord thật.', that: 'Thẻ hiện là bản xem trước, chưa đẩy lên Discord.' }),
    T('anh lon', { la: 'Ảnh lớn là ảnh vuông chính của thẻ.', bat: 'Mở trình chỉnh thẻ, chọn mục "Ảnh lớn" rồi bấm vào một ảnh trong kho.', dau: 'Mục "Ảnh lớn" trong trình chỉnh thẻ.' }),
    T('anh nho', { la: 'Ảnh nhỏ là ảnh tròn ở góc ảnh lớn.', bat: 'Trong trình chỉnh thẻ chọn "Ảnh nhỏ" rồi chọn ảnh.', tat: 'Trong mục "Ảnh nhỏ", bấm "Bỏ ảnh nhỏ".', dau: 'Trong trình chỉnh thẻ.' }),
    T('kho anh|anh|hinh', { la: 'Kho ảnh chứa các ảnh dùng cho thẻ và hình nền.', bat: 'Vào Kho ảnh, bấm chọn tệp để tải lên. Cần đăng nhập trước. Ảnh được cắt vuông 512×512.', tat: 'Trong Kho ảnh, bấm xóa ở ảnh muốn bỏ.', dau: 'Mục Kho ảnh trên thanh trên cùng.', loi: 'Kiểm tra bạn đã đăng nhập, tệp đúng là ảnh và mạng ổn định.', tt: () => 'Kho của bạn đang có ' + (read('nimg') || '0') + ' ảnh.' }),
    T('keyframe|timeline', { la: 'Keyframe là một trạng thái của thẻ. Timeline chạy lần lượt các keyframe.', bat: 'Vào Hồ sơ, bấm "Thêm keyframe", bật "Timeline", rồi bấm nút phát ở ô Xem trước.', tat: 'Gạt tắt "Timeline" trong Hồ sơ.', dau: 'Trong mục Hồ sơ.', loi: 'Cần từ 2 keyframe trở lên mới thấy thẻ đổi qua lại.', tt: onOff('tl', 'Timeline') }),
    T('dong ho|bo dem|timer|dem nguoc', { la: 'Bộ đếm thời gian hiện thời gian đã trôi qua hoặc còn lại trên thẻ.', bat: 'Trong trình chỉnh thẻ, mở "Bộ đếm thời gian" và bật "Hiện đồng hồ". Chỉ đặt mốc kết thúc thì đếm ngược.', tat: 'Tắt "Hiện đồng hồ" trong mục Bộ đếm thời gian.', loi: 'Muốn lặp lại cần đủ mốc bắt đầu và kết thúc.' }),
    T('party|so nguoi', { la: 'Party hiện số người, ví dụ (2/5), cạnh Trạng thái.', bat: 'Trong trình chỉnh thẻ mở "Party", bật lên và nhập hai số lớn hơn 0.', tat: 'Tắt "Bật Party".' }),
    T('nut watch|watch|youtube|twitch', { la: 'Nút Watch dẫn tới video YouTube hoặc Twitch.', bat: 'Chọn loại "Đang stream", mở mục "Nút Watch" và dán link.', loi: 'Link phải là https của YouTube hoặc Twitch và loại phải là Đang stream.' }),
    T('spotify|nghe nhac', { la: 'Thẻ Spotify có nút "Nghe cùng".', bat: 'Chọn loại Spotify, mở "Nút Spotify" và dán link open.spotify.com.', loi: 'Kiểm tra loại hoạt động là Spotify và link đúng định dạng.' }),
    T('nut|nut bam|button', { la: 'Thẻ có tối đa 2 nút kèm link.', bat: 'Mở "Nút 1" hoặc "Nút 2", nhập chữ (tối đa 32 ký tự) và link https://', tat: 'Xóa chữ của nút.', loi: 'Nút cần có chữ và link bắt đầu bằng https://' }),
    T('cong dong|mau the|preset', { la: 'Cộng đồng là nơi chia sẻ và dùng thẻ mẫu.', bat: 'Vào Cộng đồng, bấm "Chia sẻ thẻ hiện tại lên cộng đồng".', tat: 'Bạn có thể xóa mẫu do chính mình chia sẻ.', dau: 'Mục Cộng đồng trên thanh trên cùng.', loi: 'Chia sẻ cần đăng nhập và có mạng.' }),
    T('thoi tiet|nhiet do', { la: 'Thời tiết lấy từ Open-Meteo theo thành phố bạn chọn.', bat: 'Bấm ⋮, chọn tab Thời tiết, gõ tên thành phố rồi nhấn Enter.', dau: 'Nút ⋮, tab Thời tiết.', loi: 'Kiểm tra mạng rồi chọn lại thành phố.' }),
    T('mui gio', { la: 'Múi giờ dùng cho biến thời gian trên thẻ.', bat: 'Bấm ⋮, tab Múi giờ: chọn trong danh sách, dùng giờ thiết bị hoặc đồng bộ theo thành phố.', dau: 'Nút ⋮, tab Múi giờ.' }),
    T('bien|placeholder', { la: 'Biến tự thay bằng dữ liệu: {city}, {temp:c}, {weather}, {humidity}, {time}.', bat: 'Ở ô nhập trong trình chỉnh thẻ, chọn "{ } Biến" để chèn.', loi: 'Biến thời tiết chỉ hiện khi đã tải được thời tiết.' }),
    T('giao dien|mau sac|hinh nen|anh nen|theme', { la: 'Bạn đổi được màu nền, khung, màu nhấn, ảnh nền và hiệu ứng.', bat: 'Bấm ⋮, tab Giao diện. Có sẵn bộ Đen, Đêm xanh, Hồng, Rừng. Xong bấm "Lưu thay đổi".', tat: 'Chọn lại bộ "Đen", ảnh nền "Không", hiệu ứng "Không".', dau: 'Nút ⋮, tab Giao diện.', loi: 'Đóng hộp mà chưa lưu thì giao diện trở về như cũ.' }),
    T('tai khoan|account|acc', { la: 'Bạn có thể lưu tối đa 2 tài khoản July và chuyển qua lại.', bat: 'Bấm "Quản lý tài khoản", chọn "+ Thêm tài khoản".', tat: 'Trong Quản lý tài khoản, bấm "Gỡ".', dau: 'Nút Quản lý tài khoản trên thanh trên cùng.', loi: 'Phiên hết hạn thì thêm lại tài khoản. Đừng gửi mật khẩu vào khung chat.' }),
    T('phien|phien dang nhap|thiet bi', { la: 'Phiên đăng nhập cho biết thiết bị nào đang dùng tài khoản.', tat: 'Bấm ⋮, tab Phiên đăng nhập, rồi "Đăng xuất" hoặc "Đăng xuất các phiên khác".', dau: 'Nút ⋮, tab Phiên đăng nhập.', loi: 'Thấy thiết bị lạ thì đăng xuất các phiên khác và đổi mật khẩu.' }),
    T('nhat ky|log', { la: 'Nhật ký ghi lại các thao tác gần đây.', dau: 'Trang Tổng quan, bên cạnh Điều khiển nhanh.', bat: 'Bấm "Tất cả" hoặc "Lỗi" để lọc, nút tròn để tải lại.' }),
    T('id', { la: 'ID là mã của tài khoản July.', bat: 'Ở Tổng quan bấm "Chép ID".', dau: 'Trang Tổng quan.', tt: () => 'ID của bạn: ' + (read('uid') || 'chưa có') })
  ];
  const INTENTS = [
    ['tt', 'dang bat chua|dang bat khong|bat chua|trang thai|may anh|bao nhieu|la bao nhieu|cua toi|cua minh|co dang'],
    ['loi', 'loi|khong duoc|khong chay|khong hien|bi hu|khong bat duoc|khong hoat dong'],
    ['that', 'that khong|co that|demo|len discord|hien tren discord'],
    ['tat', 'tat|xoa|go bo|huy|dung|bo'],
    ['dau', 'o dau|cho nao|muc nao|nam dau|tim dau'],
    ['bat', 'bat|lam sao|sao de|cach|the nao|lam the nao|huong dan|them|doi|chinh|sua|dung sao|tao|tai len|chia se|chep'],
    ['la', 'la gi|de lam gi|co tac dung|giai thich|nghia la']
  ].map(([k, w]) => [k, w.split('|')]);
  // chịu lỗi gõ sai 1 ký tự (từ dài từ 5 chữ)
  const near = (a, b) => {
    if (a === b) return true;
    if (b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1);
  };
  const has = (words, key) => {
    const k = key.split(' ');
    return words.some((_, i) => k.every((w, j) => near(words[i + j] || '', w)));
  };
  let lastTopic = null;
  const answer = q => {
    const text = norm(q), words = text.trim().split(' ');
    let topic = null, len = 0;
    for (const t of TOPICS) for (const k of t.keys) if (k.length > len && has(words, k)) { topic = t; len = k.length; }
    const intent = INTENTS.find(([, list]) => list.some(k => text.includes(` ${k} `)))?.[0];
    // hỏi nối tiếp: "còn tắt thì sao?"
    if (!topic && intent && words.length <= 5 && lastTopic?.a[intent]) topic = lastTopic;
    const chat = faq(text);
    if (topic && (intent || !chat)) {
      lastTopic = topic;
      const r = topic.a[intent] || topic.a.la;
      return typeof r === 'function' ? r() : r;
    }
    return chat || 'Mình chưa hiểu ý bạn. Bạn thử hỏi kiểu: "cách bật treo voice", "AFK đang bật chưa", "đổi ảnh nền ở đâu".';
  };
  // ===== TRÒ CHUYỆN: bot nhớ đang nói chuyện gì, hỏi lại và nói tiếp =====
  // Mỗi chuyện: say = câu mở (kèm câu hỏi), next = [từ khóa trả lời, câu đáp, chuyện nối tiếp], other = câu đáp khi không khớp
  const has2 = (t, keys) => new RegExp(` (${keys}) `).test(t);
  const CHAT = {
    an: { on: 'an com|an chua|an gi chua|doi bung|doi qua|them an|an gi bay gio|an gi ngon|doi muon chet',
      say: ['Nhắc tới ăn là thấy vui rồi đó. Bạn ăn gì chưa?', 'Ủa, đói bụng hả? Bạn ăn gì chưa đó?'],
      next: [['chua|chua an|dang doi|doi', ['Trời, đừng để bụng đói nha. Bạn đang thèm món gì?'], 'mon'], ['roi|an roi|moi an|vua an', ['Giỏi ta. Nay ăn món gì vậy, kể nghe với?'], 'mon']],
      other: ['Vụ ăn uống là phải tính kỹ à nha. Bạn thèm món gì nhất lúc này?'], then: 'mon' },
    mon: { next: [['pho|bun|hu tieu|mi|banh canh', ['Món nước hả, húp miếng nóng nóng là đã. Bạn thích bỏ nhiều ớt không?']], ['com|com tam', ['Cơm thì chắc bụng khỏi bàn. Có miếng sườn nướng nữa là hết ý ha.']], ['tra sua|che|banh|kem', ['Đồ ngọt nữa hả, nghe là thấy thèm giùm luôn. Lâu lâu tự thưởng cũng vui ha.']]],
      other: ['Nghe cũng hấp dẫn đó. Món đó bạn ăn ở nhà hay mua ngoài?', 'Ồ, món đó có gì mà bạn mê vậy?'] },
    hoc: { on: 'di hoc|hoc ve|o truong|di thi|sap thi|kiem tra|bai tap nhieu|hoc hanh',
      say: ['Chuyện học hả, kể nghe coi. Dạo này học có căng không?'],
      next: [['cang|met|kho|nhieu|ap luc|chan', ['Nghe là thấy đuối giùm rồi. Môn nào hành bạn dữ nhất?'], 'mon_hoc'], ['binh thuong|on|khong|de|vui', ['Vậy là đỡ rồi. Có môn nào bạn thấy thích không?'], 'mon_hoc']],
      other: ['Rồi sao nữa, kể tiếp đi. Môn nào làm bạn để ý nhất?'], then: 'mon_hoc' },
    mon_hoc: { other: ['À, môn đó ha. Bạn kẹt ở phần nào, hay tại thầy cô giảng nhanh quá?', 'Ra là môn đó. Bạn thích hay sợ nó hơn?'] },
    lam: { on: 'di lam|tan lam|tang ca|sep|cong viec|dong nghiep',
      say: ['Đi làm chắc cũng nhiều chuyện ha. Nay công việc sao rồi?'],
      next: [['met|cang|ap luc|chan|buc|tang ca|nhieu', ['Cực cho bạn ghê. Mệt vì việc nhiều hay vì người ta làm mình bực?']], ['on|binh thuong|vui|tot', ['Nghe ổn áp đó. Có chuyện gì vui ở chỗ làm không?']]],
      other: ['Vậy hả. Rồi lúc đó bạn làm sao?'] },
    ngu: { on: 'mat ngu|khong ngu duoc|chua ngu|thuc khuya|buon ngu',
      say: ['Ủa, chuyện ngủ nghê sao đó? Bạn đang buồn ngủ hay là trằn trọc?'],
      next: [['buon ngu|met|duoi', ['Vậy thì đi ngủ đi nè, chuyện gì mai nói tiếp cũng được.']], ['tran troc|khong ngu duoc|mat ngu|suy nghi', ['Nằm hoài mà mắt cứ mở là khó chịu lắm. Trong đầu đang nghĩ chuyện gì vậy?'], 'tam_su']],
      other: ['Nhớ đừng thức khuya quá nha. Mà sao giờ này còn thức đó?'] },
    game: { on: 'choi game|minecraft ne|lien quan|free fire|roblox|leo rank',
      say: ['Game hả, chủ đề này vui nè. Bạn đang chơi game gì?'],
      other: ['Nghe cuốn đó. Bạn thích chơi một mình hay rủ bạn bè?', 'Ghê nha. Chơi game đó có pha nào nhớ đời không?'] },
    nhac: { on: 'bai hat|nghe bai gi|ca si|thich nhac',
      say: ['Nói tới nhạc nè. Dạo này bạn hay nghe bài gì?'],
      other: ['Bài đó hợp nghe lúc nào nhất, theo bạn?', 'Ồ, bạn thích nó vì giai điệu hay vì lời?'] },
    yeu: { on: 'crush|nguoi yeu|that tinh|chia tay|thich mot nguoi|bi tu choi',
      say: ['Ồ, chuyện tình cảm hả. Đang vui hay đang rầu đó?'],
      next: [['vui|hanh phuc|thich lam', ['Nghe là thấy tim bay bay rồi. Người đó có gì làm bạn thích vậy?']], ['rau|buon|chia tay|that tinh|tu choi|dau', ['Thương bạn ghê, chuyện này đau thiệt. Bạn muốn kể từ đầu không, mình nghe.'], 'tam_su']],
      other: ['Rồi người đó biết bạn nghĩ vậy chưa?'] },
    buon: { on: 'buon|buon qua|chan doi|co don|ap luc|stress|muon khoc|tam su',
      say: ['Sao vậy nè? Có chuyện gì thì cứ kể, mình đang nghe đây.'], then: 'tam_su' },
    tam_su: { next: [['khong co gi|thoi|khong muon noi|bo di', ['Ừ, chưa muốn nói cũng không sao. Khi nào muốn thì mình nghe nha.'], null]],
      other: ['Ừ, mình nghe nè. Rồi sao nữa?', 'Chuyện vậy thì buồn cũng phải thôi. Lúc đó bạn thấy sao?', 'Nghe nặng lòng thiệt. Có ai ngoài đời biết chuyện này chưa?', 'Cảm ơn bạn đã kể. Bạn nghĩ điều gì làm bạn khó chịu nhất trong chuyện đó?'], then: 'tam_su' },
    vui: { on: 'vui qua|dang vui|tin vui|duoc diem cao|dau roi|trung thuong',
      say: ['Ui, nghe có tin vui. Kể liền đi, chuyện gì vậy?'],
      other: ['Đã quá ta! Vậy định ăn mừng sao đây?', 'Chúc mừng nha, xứng đáng đó. Ai là người bạn khoe đầu tiên?'] },
    chan: { on: 'chan qua|dang chan|khong co gi lam|ranh qua|noi chuyen di|noi gi di|tro chuyen',
      say: ['Rảnh thì tám chút đi. Bạn muốn nghe chuyện hay kể mình nghe ngày hôm nay?'],
      next: [['nghe chuyen|ke chuyen|ke di|chuyen di|nghe', ['Ok, ngồi ngay ngắn nha. Có con mèo ngày nào cũng ra đầu hẻm ngồi chờ. Ai cũng tưởng nó chờ chủ. Muốn biết nó chờ gì không?'], 'meo'], ['ke|hom nay|ngay', ['Mình hóng đây. Hôm nay có gì đáng nhớ nhất?'], 'tam_su']],
      other: ['Vậy đổi món nha: bạn thích biển hay núi hơn?'], then: 'bien' },
    meo: { next: [['co|muon|ke|tiep|gi|sao|u|uh', ['Nó chờ xe cá của cô Tư đi ngang. Chủ nó biết được thì dỗi nguyên buổi chiều, còn nó vẫn ngủ ngon lành. Bạn có nuôi con gì không?'], 'thu']], other: ['Thôi để dành đoạn kết, khi nào muốn nghe thì nhắn "kể tiếp" nha.'], then: 'meo' },
    thu: { on: 'con meo|con cho|thu cung|nuoi meo|nuoi cho', say: ['Nhà bạn nuôi bé nào hả? Kể nghe với.'], other: ['Nghe cưng ghê. Bé đó có tật gì mắc cười không?', 'Vậy ở nhà ai chiều nó nhất?'] },
    bien: { next: [['bien', ['Biển ha, nghe sóng với ăn hải sản là hết sảy. Bạn đi biển lần gần nhất hồi nào?']], ['nui|rung', ['Núi thì mát mẻ, sáng ngắm mây thích lắm. Bạn thích đi với ai?']]], other: ['Cũng được ha. Nếu được đi đâu đó ngay bây giờ thì bạn chọn đâu?'] },
  };
  let flow = null, lastLine = '', myName = '';
  try { myName = localStorage.getItem('jb-name') || ''; } catch {}
  const pick = list => {
    const rest = list.filter(x => x !== lastLine);
    const pool = rest.length ? rest : list;
    return lastLine = pool[Math.floor(Math.random() * pool.length)];
  };
  const talk = q => {
    const t = norm(q);
    // câu nói về việc muốn chết hoặc tự làm đau: luôn trả lời nghiêm túc, không đùa
    if (has2(t, 'tu tu|tu sat|muon chet|khong muon song|chang muon song|ket thuc cuoc doi|tu lam dau|rach tay') && !has2(t, '(doi|met|nong|lanh|buon ngu|tuc|so|cuoi) muon chet')) {
      flow = 'tam_su';
      return 'Mình rất lo khi nghe bạn nói vậy. Bạn quan trọng, và bạn không nên ở một mình lúc này.\nHãy gọi hoặc nhắn ngay cho một người bạn tin tưởng và nhờ họ đến với bạn. Nếu đang nguy hiểm, gọi 115. Nếu bạn dưới 18 tuổi, gọi 111.\nBạn đang ở một mình không?';
    }
    // nhớ tên
    const n = q.match(/(?:mình|tôi|tui|em|anh|chị) tên (?:là )?([\p{L} ]{1,20})/iu) || q.match(/^tên (?:mình|tôi|tui|em) là ([\p{L} ]{1,20})/iu);
    if (n && !/ (gì|chi) *$/i.test(' ' + n[1])) {
      myName = n[1].trim();
      try { localStorage.setItem('jb-name', myName); } catch {}
      return `Chào ${myName} nha, mình nhớ tên bạn rồi. Hôm nay của bạn sao rồi?`;
    }
    if (has2(t, 'ten minh la gi|ten toi la gi|minh ten gi|toi ten gi|nho ten minh khong'))
      return myName ? `Bạn tên ${myName} chứ gì, mình nhớ mà.` : 'Bạn chưa nói tên cho mình nghe. Bạn tên gì vậy?';
    // hỏi về chức năng của web thì để phần hỗ trợ trả lời
    if (has2(t, 'treo voice|afk|shortcut|shortcuts|kho anh|keyframe|timeline|rich presence|giao dien|tai khoan|cong dong|mui gio|dang nhap|nhat ky|hinh nen|anh nen|nut|the')
        && has2(t, 'bat|tat|cach|lam sao|o dau|la gi|loi|xoa|them|doi')) { flow = null; return null; }
    // đang nói dở một chuyện
    const cur = CHAT[flow];
    for (const [keys, replies, to] of cur?.next || [])
      if (has2(t, keys)) { flow = to || null; return pick(replies); }
    // bắt đầu chuyện mới
    for (const [id, c] of Object.entries(CHAT))
      if (c.on && id !== flow && has2(t, c.on)) { flow = c.next ? id : c.then || id; return pick(c.say); }
    // câu đệm ngắn
    if (has2(t, 'haha|hihi|hehe|kkk')) return pick(['Cười vậy là vui rồi ha.', 'Haha, có gì vui kể nghe ké với.']);
    if (has2(t, 'vay ha|that ha|vay a')) return pick(['Ừa đó. Còn bạn thấy sao?', 'Thiệt mà. Bạn nghĩ sao?']);
    if (has2(t, 'tam biet|bye|ngu ngon|cam on|may gio|thu may')) { flow = null; return null; }
    if (cur?.other) { flow = cur.then || null; return pick(cur.other); }
    return null;
  };

  // ===== MỞ RỘNG GIAO TIẾP ĐỜI THƯỜNG, TÂM SỰ, AN ỦI, TRÊU CHỌC & ĐỘNG VIÊN (GIỮ NGUYÊN CODE CŨ) =====
  const memState = {
    lastMood: '',
    lastCrushNote: '',
    lastJokeIndex: 0,
    lastRoastIndex: 0,
    lastEncouragementIndex: 0,
    lastCheckInIndex: 0,
    turns: 0
  };

  const withName = msg => myName ? msg.replace(/\bbạn\b/g, myName) : msg;

  const TEASE_LINES = [
    'Nghe giọng này là biết sắp có chuyện thú vị rồi nè, khai thật đi!',
    'Ủa, nay tự tin ghê ha. Có chuyện gì làm bạn phấn khởi vậy?',
    'Nói vậy là đang muốn trêu July hay đang cần đồng minh đây?',
    'Nghe có vẻ hơi "kịch tính" rồi đó. Kể tiếp xem nào!',
    'Ủa ủa, nghe giống như vừa làm được điều gì đó oách lắm hả?',
    'July ghi nhận độ "tự luyến" nhẹ này nha, kể thêm chi tiết đi!',
    'Thế rốt cuộc là bạn kể để khoe hay để nhờ July cổ vũ đây?',
    'Nghe tới đây là thấy giống phim dài tập rồi đó, tập tiếp theo sao nè?'
  ];

  const COMFORT_LINES = [
    'Mình hiểu là lúc này mọi thứ hơi nặng nề. Bạn không cần phải cố tỏ ra ổn ngay lập tức đâu.',
    'Nếu hôm nay chưa suôn sẻ như mong đợi, cứ cho mình một khoảng lặng nhỏ để thở đã nhé.',
    'Cảm xúc thất vọng hay buồn bã là chuyện rất bình thường. Bạn cứ nói ra cho nhẹ lòng.',
    'Đừng tự trách mình quá khắt khe nha. Ai cũng có những ngày chậm nhịp hoặc vấp ngã.',
    'Khi lòng đang rối, thử làm một việc nhỏ nhẹ nhàng như uống ngụm nước mát hay rửa mặt xem sao.',
    'Mình ở đây lắng nghe bạn kể tiếp. Từng chút một cũng được, không ai vội cả.',
    'Có những chuyện chỉ cần được nói ra thành lời là đã bớt nặng đi một phần rồi.',
    'Nếu chuyện này liên quan tới gia đình, bạn bè hay áp lực trường lớp, chia sẻ với người lớn đáng tin cậy cũng là một lựa chọn tốt nha.'
  ];

  const ENCOURAGE_LINES = [
    'Bạn đã đi được tới đây rồi, đừng đánh giá thấp nỗ lực nhỏ mỗi ngày của mình nhé.',
    'Cứ làm xong từng bước trước mắt thôi, nhìn cả núi việc một lúc dễ bị ngợp lắm.',
    'Sai một nhịp không có nghĩa là hỏng cả hành trình. Sửa lại rồi đi tiếp thôi bạn.',
    'Hôm nay làm được 50% hoặc 70% theo sức của mình vẫn tốt hơn là bỏ ngang hoàn toàn.',
    'Nghỉ ngơi đúng lúc cũng là một phần của việc cố gắng, không phải lười biếng đâu nha.',
    'Tin vào khả năng tự học và tự điều chỉnh của bạn thêm một chút nữa xem sao.',
    'Có những tiến bộ rất âm thầm nhưng đến lúc nhìn lại sẽ thấy khác hẳn.',
    'Cứ giữ nhịp đều đặn nhé, vội quá dễ vấp, chậm mà chắc vẫn ổn.'
  ];

  const CHECKIN_LINES = [
    'Hôm nay nhịp sống của bạn thế nào? Có chuyện gì làm bạn bận tâm hay hào hứng không?',
    'Dạo này bạn ngủ đủ giấc chưa, hay lại đang cú đêm làm việc/học tập đó?',
    'Từ lúc mở máy tới giờ, có khoảnh khắc nào làm bạn mỉm cười chưa?',
    'Hôm nay bạn dành thời gian cho bản thân được bao lâu rồi?',
    'Có mục tiêu nhỏ nào bạn đang muốn hoàn thành trong hôm nay không?',
    'Nếu chấm điểm tâm trạng hôm nay từ 1 tới 10, bạn chấm mấy điểm?'
  ];

  const RIDDLES = [
    { q: 'Đố vui nhẹ nhàng nè: Cái gì càng kéo càng ngắn?', a: 'Là điếu thuốc hoặc sợi dây khi bị thắt nút — thôi mình chọn sợi dây bị thắt nút cho lành mạnh nha!' },
    { q: 'Đố vui nè: Cái gì có mắt mà không nhìn thấy gì?', a: 'Là cây kim hoặc củ khoai tây đó!' },
    { q: 'Thử một câu đố vui nhé: Cái gì luôn đi tới mà không bao giờ tới nơi?', a: 'Là ngày mai hoặc tương lai đó bạn!' },
    { q: 'Đố vui nè: Cái gì có răng mà không cắn được?', a: 'Là cái lược hoặc cái cưa nè!' },
    { q: 'Một câu đố nhẹ đầu: Cái gì càng chia sẻ càng nhiều lên?', a: 'Là niềm vui hoặc kiến thức đó!' }
  ];

  const LOVE_SCENARIOS = [
    {
      match: 'thich thầm|crush|nho nguoi ta|thich ai do|tim dap nhanh',
      replies: [
        'Ồ, cảm giác thích thầm ai đó lúc nào cũng làm tâm trạng lên xuống thất thường ha. Người đó có điểm gì khiến bạn để ý vậy?',
        'Thích một người đôi khi vui mà cũng hơi hồi hộp nữa. Bạn thấy hai người hay nói chuyện với nhau nhiều không?',
        'Cảm giác mong tin nhắn hay để ý từng hành động nhỏ của người ta quen lắm luôn. Hiện tại bạn thấy mối quan hệ này đang ở mức nào?'
      ]
    },
    {
      match: 'gian nhau|im lang|khong rep|seen|lanh nhat',
      replies: [
        'Bị rep chậm hoặc im lặng tự nhiên làm mình hay suy nghĩ lung tung lắm. Có thể người ta đang bận hoặc chưa biết nói gì thôi, đừng vội kết luận nha.',
        'Lúc hai người đang xa cách hay hiểu lầm, lòng mình dễ chùng xuống thật. Bạn định nhắn hỏi thẳng hay chờ thêm một lúc?',
        'Đôi khi mỗi người có cách xử lý cảm xúc khác nhau. Bạn thấy điều gì đang khiến bạn băn khoăn nhất lúc này?'
      ]
    },
    {
      match: 'lo lang tinh cam|so khong hop|khong biet nguoi ta nghi gi|so bi tu choi',
      replies: [
        'Chuyện tình cảm vốn khó đoán trước nên lo lắng cũng là dễ hiểu. Bạn có đang đặt kỳ vọng quá cao hay tự gây áp lực cho bản thân không?',
        'Dù kết quả thế nào thì việc bạn biết trân trọng cảm xúc của mình cũng rất quan trọng. Bạn muốn tâm sự thêm về chuyện này không?',
        'Mình không đoán được suy nghĩ của người khác, nhưng mình có thể cùng bạn gỡ rối từng ý một nếu bạn muốn kể.'
      ]
    },
    {
      match: 'hanh phuc|duoc quan tam|duoc tang qua|di choi vui',
      replies: [
        'Nghe có vẻ ngọt ngào và vui vẻ quá ha! Khoảnh khắc nào làm bạn nhớ nhất hôm nay?',
        'Được quan tâm và thấy vui vẻ là điều rất đáng quý. Bạn có dự định gì sắp tới cùng người đó không?'
      ]
    }
  ];

  const EXTRA_TOPICS = [
    {
      id: 'tinh_cam_sau',
      keys: ['chuyen tinh cam', 'yeu duong', 'cam xuc', 'trai tim', 'hen ho', 'thich mot ban', 'tinh cam'],
      openers: [
        'Chuyện tình cảm lúc nào cũng có nhiều cung bậc lắm. Hôm nay lòng bạn đang thấy thế nào?',
        'Tâm sự chuyện tình cảm nha. Có chuyện gì mới xảy ra làm bạn suy nghĩ vậy?'
      ],
      followUps: [
        'Nghe cũng nhiều cảm xúc đó. Theo bạn, điều khiến bạn vui hay bận tâm nhất trong chuyện này là gì?',
        'Mỗi mối quan hệ đều có nhịp điệu riêng. Bạn thấy mình đang thoải mái hay đang phải gồng lên nhiều hơn?'
      ],
      nextTopic: 'tinh_cam_sau'
    },
    {
      id: 'treu_choc',
      keys: ['treu minh', 'treu toi', 'ca khia', 'do vui', 'choi vui', 'hai huoc', 'pha tro'],
      openers: [
        'Muốn July trêu nhẹ hay muốn chơi đố vui đây? Chọn một cái đi nào!',
        'Sẵn sàng chưa? Để July thả một câu đố hoặc trêu nhẹ cho bớt căng thẳng nha.'
      ],
      followUps: [
        'Haha, phản ứng của bạn nhanh đó! Thử thêm câu nữa hay đổi chủ đề khác nè?',
        'Đừng để bị trêu vài câu mà tự ái nha, kể tiếp xem hôm nay bạn có pha nào hài hước không?'
      ],
      nextTopic: 'treu_choc'
    },
    {
      id: 'an_ui_chia_se',
      keys: ['an ui', 'chia se', 'kho tam', 'ngot ngat', 'kho noi', 'bat luc', 'tu ti', 'sam hoi'],
      openers: [
        'July ở đây để nghe và chia sẻ cùng bạn. Có chuyện gì đang làm bạn nặng lòng vậy?',
        'Không cần giấu đâu, có chuyện gì khó nói cứ kể từ từ cho mình nghe.'
      ],
      followUps: [
        'Cảm ơn bạn đã tin tưởng kể ra. Nếu đổi góc nhìn một chút, bạn thấy mình cần được hỗ trợ thêm điều gì?',
        'Mình ghi nhận những gì bạn vừa chia sẻ. Bạn muốn nghe lời động viên hay chỉ cần kể tiếp cho vơi bớt?'
      ],
      nextTopic: 'an_ui_chia_se'
    },
    {
      id: 'hoi_tham_dong_vien',
      keys: ['hoi tham', 'quan tam minh', 'nho hoi tham', 'co gang', 'no luc', 'chua tot', 'bi che'],
      openers: [
        'Hỏi thăm nhau chút nhé: dạo này sức khỏe, việc học và tinh thần của bạn đang thế nào?',
        'Động viên bạn một cái nha! Gần đây bạn đang cố gắng cho mục tiêu nào nhất?'
      ],
      followUps: [
        'Nghe vậy là thấy bạn cũng đang rất cố gắng rồi đó. Nhớ giữ sức khỏe cho chặng đường dài nhé.',
        'Nếu gặp đoạn chững lại, thử chia nhỏ việc ra từng bước 15–20 phút xem có dễ thở hơn không.'
      ],
      nextTopic: 'hoi_tham_dong_vien'
    },
    {
      id: 'thoi_tiet_cam_xuc',
      keys: ['troi mua', 'troi nang', 'troi lanh', 'troi nong', 'thoi tiet buon'],
      openers: [
        'Thời tiết cũng hay kéo theo tâm trạng lắm. Chỗ bạn đang mưa, nắng hay se lạnh vậy?',
        'Trời thay đổi đôi khi làm người ta lười ra ngoài hẳn. Hôm nay ở chỗ bạn thời tiết sao?'
      ],
      followUps: [
        'Thời tiết kiểu này mà ở nhà nghe nhạc hoặc làm việc nhẹ nhàng thì hợp lý quá còn gì.',
        'Ra ngoài nhớ mang áo khoác hoặc ô/dù cho đỡ dầm mưa dãi nắng nha.'
      ],
      nextTopic: 'thoi_tiet_cam_xuc'
    },
    {
      id: 'so_thich_giai_tri',
      keys: ['xem phim', 'doc sach', 've tranh', 'chup anh', 'so thich', 'giai tri', 'anime', 'manga'],
      openers: [
        'Nói tới giải trí là thấy mắt sáng lên liền. Gần đây bạn đang mê phim, sách hay sở thích gì?',
        'Những lúc rảnh rỗi bạn thường làm gì để xả stress?'
      ],
      followUps: [
        'Sở thích đó nghe cuốn thật. Có tác phẩm hoặc khoảnh khắc nào làm bạn ấn tượng nhất gần đây không?',
        'Duy trì một sở thích lành mạnh mỗi tuần giúp đầu óc nhẹ hơn hẳn đó.'
      ],
      nextTopic: 'so_thich_giai_tri'
    }
  ];

  let extraFlow = null;
  let extraHistory = [];

  const rememberExtra = line => {
    extraHistory.push(line);
    if (extraHistory.length > 10) extraHistory.shift();
  };

  const pickUniqueExtra = list => {
    const candidates = list.filter(x => !extraHistory.includes(x));
    const pool = candidates.length ? candidates : list;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    rememberExtra(chosen);
    return withName(chosen);
  };

  const isBotIdentityOrFeelingQuestion = t => has2(
    t,
    'ban co cam xuc|ban biet buon|ban biet vui|ban biet yeu|ban la ai vay|ban co trai tim|bot co cam xuc|july co cam xuc'
  );

  const replyBotIdentityHonest = () => pickUniqueExtra([
    'Mình là bot trò chuyện của July nên không có cảm xúc thật hay đời sống riêng như con người, nhưng mình luôn sẵn sàng lắng nghe và trò chuyện cùng bạn một cách chân thành trong khả năng của mình.',
    'July là trợ lý bot, không vui buồn hay yêu ghét như người thật đâu nha. Nhưng chuyện của bạn thì mình có thể cùng phân tích và chia sẻ nè.'
  ]);

  const replyRiddleOrTease = t => {
    if (has2(t, 'do vui|cau do|do di|do july')) {
      const item = RIDDLES[memState.lastJokeIndex % RIDDLES.length];
      memState.lastJokeIndex++;
      return `${item.q}\n(Gợi ý nhẹ: nghĩ theo nghĩa đen hoặc chơi chữ xem sao nhé — đáp án: ${item.a})`;
    }
    const line = TEASE_LINES[memState.lastRoastIndex % TEASE_LINES.length];
    memState.lastRoastIndex++;
    return withName(line);
  };

  const replyLoveSpecific = t => {
    for (const sc of LOVE_SCENARIOS) {
      if (has2(t, sc.match)) {
        memState.lastCrushNote = t.trim();
        return pickUniqueExtra(sc.replies);
      }
    }
    return null;
  };

  const replyComfortOrEncourage = t => {
    if (has2(t, 'an ui|buon lam|tui than|co don mot minh|khong ai hieu|ap luc qua|met moi lam')) {
      memState.lastMood = 'down';
      const line = COMFORT_LINES[memState.lastEncouragementIndex % COMFORT_LINES.length];
      memState.lastEncouragementIndex++;
      return withName(line);
    }
    if (has2(t, 'dong vien|tiep suc|co len|bat dau lai|so khong lam duoc|thieu dong luc')) {
      memState.lastMood = 'need_boost';
      const line = ENCOURAGE_LINES[memState.lastEncouragementIndex % ENCOURAGE_LINES.length];
      memState.lastEncouragementIndex++;
      return withName(line);
    }
    if (has2(t, 'hoi tham|sao roi|hom nay sao|dao nay sao|tinh hinh sao')) {
      const line = CHECKIN_LINES[memState.lastCheckInIndex % CHECKIN_LINES.length];
      memState.lastCheckInIndex++;
      return withName(line);
    }
    return null;
  };

  const extraTalk = q => {
    memState.turns++;
    const t = norm(q);

    // Không chiếm quyền nếu người dùng đang hỏi trực tiếp về tính năng của web July
    if (
      has2(t, 'treo voice|afk|shortcut|shortcuts|kho anh|keyframe|timeline|rich presence|giao dien|tai khoan|cong dong|mui gio|dang nhap|nhat ky|hinh nen|anh nen|nut|the|tong quan|ho so')
      && has2(t, 'bat|tat|cach|lam sao|o dau|la gi|loi|xoa|them|doi|chinh|sua')
    ) {
      extraFlow = null;
      return null;
    }

    // Giữ an toàn nghiêm túc nếu có dấu hiệu tự hại / nguy hiểm
    if (
      has2(t, 'tu tu|tu sat|muon chet|khong muon song|chang muon song|ket thuc cuoc doi|tu lam dau|rach tay')
      && !has2(t, '(doi|met|nong|lanh|buon ngu|tuc|so|cuoi) muon chet')
    ) {
      extraFlow = null;
      return null;
    }

    if (isBotIdentityOrFeelingQuestion(t)) {
      return replyBotIdentityHonest();
    }

    const loveReply = replyLoveSpecific(t);
    if (loveReply) {
      extraFlow = 'tinh_cam_sau';
      return loveReply;
    }

    const careReply = replyComfortOrEncourage(t);
    if (careReply) {
      extraFlow = 'an_ui_chia_se';
      return careReply;
    }

    if (has2(t, 'treu|ca khia|do vui|cau do|do di|pha tro|choi vui')) {
      extraFlow = 'treu_choc';
      return replyRiddleOrTease(t);
    }

    // Tiếp tục mạch chuyện mở rộng nếu đang ở trong một mạch riêng
    if (extraFlow) {
      const active = EXTRA_TOPICS.find(item => item.id === extraFlow);
      if (active) {
        if (has2(t, 'doi chuyen|thoi khong noi nua|chuyen khac|bo qua')) {
          extraFlow = null;
          return withName('Oke nha, mình đổi chủ đề khác. Hôm nay bạn muốn tâm sự, đố vui hay hỏi chuyện gì nè?');
        }
        return pickUniqueExtra(active.followUps);
      }
    }

    // Khớp chủ đề mở rộng mới
    for (const topic of EXTRA_TOPICS) {
      if (topic.keys.some(k => t.includes(` ${k} `))) {
        extraFlow = topic.nextTopic || null;
        return pickUniqueExtra(topic.openers);
      }
    }

    // Nếu người dùng nhắn câu rất ngắn hoặc biểu cảm khi đang có tâm trạng trước đó
    const words = t.trim().split(' ').filter(Boolean);
    if (words.length <= 3 && memState.lastMood === 'down') {
      return withName('Mình vẫn đang nghe bạn đây. Nếu chưa muốn nói nhiều thì nhắn thêm vài chữ cũng được, không áp lực nha.');
    }

    return null;
  };

  const baseTalk = talk;
  const enhancedTalk = q => {
    const primary = baseTalk(q);
    if (primary) return primary;
    return extraTalk(q);
  };

  // Bảng mở rộng bổ sung thêm các mẫu câu phản hồi tự nhiên cho các tình huống giao tiếp hằng ngày
  const EXTRA_SNIPPETS = [
    ['nho qua|nho nha|nho ban be|nho nguoi quen', ['Nhớ người quen hay nhớ nhà đôi khi làm mình thấy chùng xuống thật. Bạn đang nhớ ai hay nhớ điều gì nhất?', 'Có những lúc bỗng dưng nhớ lại kỷ niệm cũ. Bạn muốn kể một kỷ niệm vui không?']],
    ['bi mang|bi trach|bi hieu lam|oan uc', ['Bị hiểu lầm hay bị trách oan ức thật sự khó chịu. Bạn đã có cơ hội nói rõ suy nghĩ của mình chưa?', 'Nghe bực bội và tủi thân thật. Bạn có cần bình tĩnh lại một chút rồi mới nói chuyện tiếp không?']],
    ['hoi hop|run qua|sap toi luot|lo qua', ['Hít thở chậm vài nhịp nha, hồi hộp là dấu hiệu cho thấy bạn đang quan tâm tới việc này. Bạn đang chuẩn bị cho việc gì vậy?', 'Cứ thả lỏng vai và cổ một chút nhé. Bạn làm được tới đây là đã chuẩn bị khá nhiều rồi.']],
    ['tu hao|gioi qua|lam duoc roi|thanh cong roi', ['Quá xịn luôn! Tự hào về thành quả của chính mình là điều rất đáng làm đó.', 'Nghe tin tốt là thấy vui lây luôn. Bạn mất bao lâu để làm được điều này vậy?']],
    ['luyen tap|on bai|chay deadline|lam do an|hoc khuya', ['Chạy việc hay ôn bài dồn dập dễ làm đầu óc căng như dây đàn. Bạn đã nghỉ giải lao mắt được chút nào chưa?', 'Nhớ chia nhỏ đầu mục ra làm từng cái một, đừng quên uống nước và giữ sức khỏe nha.']],
    ['ca phe|tra sua|nuoc mia|an vat|do an dem', ['Đồ ăn thức uống đúng là cứu tinh lúc đổi gió! Hôm nay bạn chọn vị gì vậy?', 'Nghe hấp dẫn quá, nhưng ăn khuya hay uống nhiều ngọt thì nhớ điều độ cho đỡ nặng bụng nha.']],
    ['nghe loi khuyen|xin loi khuyen|cho loi khuyen|nen lam sao', ['Mình có thể gợi ý vài góc nhìn để bạn tham khảo, còn quyết định cuối cùng vẫn là ở bạn. Tình huống cụ thể của bạn là gì?', 'Bạn kể rõ bối cảnh một chút nhé, mình sẽ cùng bạn liệt kê các cách xử lý nhẹ nhàng và thực tế.']],
    ['khong ai quan tam|cam thay lac long|mot minh', ['Cảm giác lạc lõng thật sự không dễ chịu chút nào. Nếu thấy cô đơn kéo dài, bạn thử trò chuyện thêm với người thân, thầy cô hoặc bạn bè gần gũi nhé.', 'Mình luôn có mặt trong khung chat này để trò chuyện cùng bạn, nhưng ngoài đời có thêm người chia sẻ trực tiếp vẫn rất quý.']]
  ];

  for (const [k, r] of EXTRA_SNIPPETS) {
    FAQ.push([k, r]);
  }
  // ===== KẾT THÚC PHẦN MỞ RỘNG (GIỮ NGUYÊN TOÀN BỘ PHẦN DƯỚI) =====

  document.body.insertAdjacentHTML('beforeend', `<style>
#jb-btn{position:fixed;right:16px;bottom:16px;z-index:8;width:52px;height:52px;border-radius:50%;border:0;background:#fff;color:#000;font-size:22px;cursor:pointer}
#jb-btn{justify-content:center;padding:0}
#jb{position:fixed;right:16px;bottom:80px;z-index:10;width:min(320px,calc(100vw - 32px));height:min(420px,70vh);display:flex;flex-direction:column;background:#0e0e10;color:#fff;border:1px solid #26262a;border-radius:18px;overflow:hidden}
#jb[hidden]{display:none}#jb header{padding:12px 16px;border-bottom:1px solid #26262a;font-weight:600}#jb-log{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
#jb-log div{white-space:pre-line;margin:0;max-width:85%;padding:8px 12px;border-radius:14px;background:#1a1a1d;align-self:flex-start}#jb-log .me2{align-self:flex-end;background:#fff;color:#000}
#jb form{display:flex;gap:8px;padding:10px}#jb input{flex:1;min-width:0;margin:0;background:#1a1a1d;color:#fff;border:1px solid #26262a;border-radius:12px;padding:10px}
@media(max-width:700px){#jb-btn{bottom:76px}#jb{bottom:140px;height:min(380px,55vh)}}
#jb-btn img{width:100%;height:100%;border-radius:50%}#jb header{display:flex;gap:10px;align-items:center}#jb header img{width:32px;height:32px;border-radius:50%}
#jb-log .row2{display:flex;gap:8px;align-items:flex-end;background:none;padding:0;max-width:100%}#jb-log .row2 img{width:26px;height:26px;border-radius:50%;flex:none}
#jb-log>*{animation:jb-in .3s ease both}@keyframes jb-in{from{opacity:0;transform:translateY(8px)}}
#jb-log .dots{display:flex;gap:4px;padding:13px 14px}.dots span{width:6px;height:6px;border-radius:50%;background:#8d8d94;animation:jb-dot 1.2s infinite}.dots span:nth-child(2){animation-delay:.15s}.dots span:nth-child(3){animation-delay:.3s}
@keyframes jb-dot{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-4px);opacity:1}}
/* viền sáng xoay quanh avatar, vòng tỏa nhẹ */
#jb-btn::before{content:"";position:absolute;inset:-3px;z-index:-1;border-radius:50%;background:conic-gradient(#a78bfa,#f0abfc,#67e8f9,#a78bfa);animation:jb-spin 3s linear infinite}
#jb-btn::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:2px solid #a78bfa;pointer-events:none;animation:jb-ping 2.4s ease-out infinite}
@keyframes jb-spin{to{rotate:1turn}}@keyframes jb-ping{from{opacity:.8}70%,to{opacity:0;scale:1.45}}
/* khung chat bung ra và thu lại */
#jb{transform-origin:bottom right;animation:jb-open .45s cubic-bezier(.34,1.56,.64,1);box-shadow:0 18px 50px #000a,0 0 28px #a78bfa30}
#jb.out{animation:jb-open .22s ease-in reverse forwards;pointer-events:none}
@keyframes jb-open{from{opacity:0;transform:translateY(24px) scale(.6)}}
/* tin nhắn nảy vào từ đúng phía */
#jb-log>*{transform-origin:bottom left;animation:jb-pop .45s cubic-bezier(.34,1.56,.64,1) both}#jb-log>.me2{transform-origin:bottom right}
@keyframes jb-pop{from{opacity:0;transform:translateY(14px) scale(.7)}}
#jb-log .reply{animation:jb-pop .4s cubic-bezier(.34,1.56,.64,1)}
#jb-log .dots{background:linear-gradient(100deg,#1a1a1d 30%,#35294f 50%,#1a1a1d 70%);background-size:220% 100%;animation:jb-shine 1.4s linear infinite}.dots span{background:#c4b5fd}
@keyframes jb-shine{from{background-position:120% 0}to{background-position:-100% 0}}
#jb-log .row2.mine{align-self:flex-end;justify-content:flex-end;transform-origin:bottom right}#jb-log .row2 img{object-fit:cover}
#jb header small{margin-left:auto;font-weight:400;font-size:11px;color:#8d8d94}
</style><button id="jb-btn" aria-label="Hỏi July"><img src="${AVA}" alt=""></button>
<div id="jb" hidden><header><img src="${AVA}" alt="">Hỏi July<small id="jb-st" role="status"></small></header><div id="jb-log"></div><form><input placeholder="Nhập câu hỏi..." aria-label="Câu hỏi"></form></div>`);
  const box = document.getElementById('jb'), logBox = document.getElementById('jb-log'), input = box.querySelector('input');
  const say = (text, mine) => {
    const d = document.createElement('div');
    d.textContent = text; if (mine) d.className = 'me2';
    let node = d;
    if (!mine) {
      node = document.createElement('div'); node.className = 'row2';
      const img = document.createElement('img'); img.src = AVA; img.alt = '';
      node.append(img, d);
    }
    if (mine) { // avatar tài khoản đang dùng, lấy từ trang
      node = document.createElement('div'); node.className = 'row2 mine';
      const img = document.createElement('img'); img.alt = '';
      img.src = document.getElementById('me')?.getAttribute('src') || document.getElementById('avatar')?.getAttribute('src')
        || 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#444"/><circle cx="12" cy="9" r="4" fill="#fff"/><path d="M4 22c0-10 16-10 16 0z" fill="#fff"/></svg>');
      node.append(d, img);
    }
    logBox.append(node); logBox.scrollTop = logBox.scrollHeight;
    return node;
  };
  // bot "đang suy nghĩ": hiện 3 chấm, rồi thay bằng câu trả lời
  let readyAt = 0, pending = 0;
  const status = () => { document.getElementById('jb-st').textContent = pending ? 'đang suy nghĩ…' : ''; };
  const think = text => {
    const node = say('', false), bubble = node.lastChild;
    bubble.className = 'dots';
    bubble.setAttribute('aria-label', 'July đang suy nghĩ');
    bubble.append(...[1, 2, 3].map(() => document.createElement('span')));
    logBox.scrollTop = logBox.scrollHeight;
    // câu dài nghĩ lâu hơn một chút; trả lời theo đúng thứ tự hỏi
    const wait = 2200 + Math.min(text.length * 15, 1800) + Math.random() * 800; // khoảng 2,2–4,8 giây
    pending++; status();
    readyAt = Math.max(Date.now() + wait, readyAt + 900);
    setTimeout(() => {
      bubble.className = 'reply';
      pending--; status();
      bubble.removeAttribute('aria-label');
      bubble.textContent = text;
      logBox.scrollTop = logBox.scrollHeight;
    }, readyAt - Date.now());
  };
  let closing;
  document.getElementById('jb-btn').onclick = () => {
    clearTimeout(closing);
    if (box.hidden || box.classList.contains('out')) { box.classList.remove('out'); box.hidden = false; input.focus(); if (!logBox.children.length) think(myName ? `${myName} quay lại rồi nè. Hôm nay sao rồi?` : 'Chào bạn, mình là July. Hôm nay của bạn thế nào?'); }
    else { box.classList.add('out'); closing = setTimeout(() => { box.hidden = true; box.classList.remove('out'); }, 220); }
  };
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const q = input.value.trim().slice(0, 200);
    if (!q) return;
    say(q, true); input.value = '';
    const a = enhancedTalk(q) || answer(q);
    if (a) think(a);
  };
})();


Nếu bạn muốn mình viết thêm riêng cho một kiểu tính cách (ví dụ: thích đố vui nhiều hơn, hay tâm sự chuyện trường lớp/bạn bè sâu hơn), cứ nhắn cho mình biết nhé!
