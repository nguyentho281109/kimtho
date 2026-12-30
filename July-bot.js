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

  // ===========================================================================
  // ===== PHẦN NÂNG CẤP GIAO TIẾP V2 (~1.800 DÒNG) - ĐẦY ĐỦ ICON VUI NHỘN =====
  // ===== GIỮ NGUYÊN 100% CODE CŨ, CHỈ MỞ RỘNG THÊM KHẢ NĂNG TRÒ CHUYỆN  =====
  // ===========================================================================
  const jbV2State = {
    mood: 'neutral',
    energy: 100,
    lastTopic: null,
    turnCount: 0,
    usedLines: [],
    favoriteFood: '',
    favoriteGame: '',
    lastCheckIn: 0,
    riddleIdx: 0,
    jokeIdx: 0,
    teaseIdx: 0,
    tipIdx: 0,
    quoteIdx: 0,
    crushNote: ''
  };

  const JB_EMOJIS = {
    happy: ['😄', '😊', '🥳', '🎉', '✨', '😆', '🙌', '💫'],
    tease: ['😜', '😏', '🤭', '😎', '🙃', '😂', '🤣', '👀'],
    comfort: ['🌿', '☕', '🫶', '🌧️', '🤍', '🫧', '🌻', '🌙'],
    encourage: ['💪', '🚀', '🔥', '⭐', '🏁', '📈', '🎯', '🌟'],
    love: ['💬', '💌', '😳', '💓', '🌸', '🎀', '💭', '✨'],
    food: ['🍜', '🍚', '🧋', '🍕', '🍟', '🍰', '🍦', '🥗'],
    game: ['🎮', '🕹️', '⚔️', '🏆', '🧩', '👾', '🎲', '🎧'],
    study: ['📚', '✏️', '🧠', '📝', '⏰', '💡', '📖', '🎓'],
    sleep: ['😴', '🛌', '🌙', '⭐', '🥱', '🌃', '💤', '🧸']
  };

  const jbRand = arr => arr[Math.floor(Math.random() * arr.length)];
  const jbPickEmoji = cat => jbRand(JB_EMOJIS[cat] || JB_EMOJIS.happy);
  const jbNameTag = msg => myName ? msg.replace(/\bbạn\b/g, myName) : msg;
  const jbPickFresh = (list) => {
    const fresh = list.filter(item => !jbV2State.usedLines.includes(item));
    const pool = fresh.length ? fresh : list;
    const chosen = jbRand(pool);
    jbV2State.usedLines.push(chosen);
    if (jbV2State.usedLines.length > 40) jbV2State.usedLines.shift();
    return jbNameTag(chosen);
  };

  const JB_V2_FAQ_GREETINGS = [
    ['chao buoi trua|buoi trua vui ve|trua nay sao', 'Chào buổi trưa nha! ☀️ Ăn uống gì chưa đó, đừng để bụng réo nha 🍜'],
    ['chao buoi chieu|buoi chieu vui ve|chieu nay sao', 'Buổi chiều vui vẻ nha! 🌤️ Làm thêm ngụm nước cho tỉnh táo nào 🥤'],
    ['chao buoi toi|toi roi ne|buoi toi vui', 'Buổi tối chill nha! 🌆 Hôm nay của bạn có chuyện gì vui không nè? ✨'],
    ['chao cuoi tuan|thu bay roi|chu nhat roi', 'Cuối tuần tới rồi! 🎉 Định ngủ nướng hay quẩy hết mình đây? 😎'],
    ['dau tuan|thu hai|tuan moi', 'Đầu tuần năng lượng nhé! 🚀 Khởi động nhẹ nhàng thôi, đừng ép bản thân quá 💪'],
    ['nua dem|khuya roi|thuc khuya', 'Khuya rồi mà còn thức hả cú đêm ơi! 🦉 Nhớ giữ sức khỏe nha 🌙'],
    ['co mat khong|day roi|len song chua', 'July có mặt đầy đủ nha! 👋✨ Cần tám chuyện gì nào?'],
    ['vua ngu day|moi thuc day|ngai ngu', 'Dậy rồi hả! 🥱 Vươn vai một cái, uống ly nước mát là tỉnh liền 💧'],
    ['sap di ngu|chuan bi ngu|len giuong', 'Chúc ngủ ngon nha! 🛌💤 Tắt đèn, gác điện thoại sang một bên cho dễ ngủ nè 🌙'],
    ['di ve roi|moi ve nha|ve toi nha', 'Về tới nhà rồi hả! 🏠 Nghỉ chân chút xíu, tháo balo ra cho nhẹ người nha 😌'],
    ['vua tam xong|di tam day|sach se roi', 'Thơm tho sạch sẽ rồi ha! 🛁✨ Giờ thì thoải mái chill thôi nè 🎵'],
    ['hom nay met qua|ngay dai qua|can pin', 'Ngày hôm nay chắc dài lắm ha 🫠 Ngồi nghỉ chút đi, bạn làm tốt lắm rồi 🌿'],
    ['ngay hom nay tuyet lam|hom nay vui lam', 'Nghe mà vui lây luôn! 🥳✨ Kể khoảnh khắc đỉnh nhất hôm nay đi nè!'],
    ['chan qua troi|khong biet lam gi luon', 'Chán hả? 🙃 Hay mình chơi đố vui, nghe chuyện xàm, hoặc tâm sự chút đi? 🎲'],
    ['tu nhien thay vui|yeu doi qua', 'Giữ ngay năng lượng xịn xò này nha! 🌟 Hôm nay chắc phải có tin gì hay lắm 😄'],
    ['hom nay binh thuong|khong co gi dac biet', 'Một ngày bình yên không drama cũng là một ngày đáng quý đó! ☁️😌'],
  ];

  const JB_V2_TEASE = [
    'Nói nghe tỉnh bơ vậy thôi chứ đang cười tủm tỉm đúng không? 😜',
    'Ủa alo, độ tự tin này là vừa uống trà sữa full topping xong hả? 🧋😎',
    'Nghe giọng là biết sắp kể một pha đi vào lòng đất rồi nè! 😂',
    'Khai thật đi, hôm nay lại quên làm việc gì rồi mới chạy vô đây đúng không? 👀',
    'July ghi nhận độ lầy lội này nha, 10 điểm không có nhưng! 🏆🤣',
    'Ủa ai cho bạn đáng yêu… à nhầm, hài hước vậy hả? 🤭',
    'Nói chuyện với bạn mà cười mỏi cả hàm luôn á (dù bot không có hàm)! 😆',
    'Nghe mùi drama phảng phất đâu đây nha, hóng liền hóng liền! 🍿👀',
    'Lại bày trò gì nữa đây, kể rõ xem nào! 😏',
    'Bình tĩnh nha, chưa gì đã quắn quéo lên rồi! 😂',
    'Có vẻ bạn đang định khoe chiến tích gì đó đúng không? Triển luôn đi! 🎤✨',
    'Thế này thì ai chơi lại bạn nữa! 🙃🎉',
    'Ủa sao nay hiền bất thường vậy, có âm mưu gì đúng không? 🤨😄',
    'Nghe câu này xong là thấy cả bầu trời giải trí rồi đó! 🎪🤣',
    'Nói vậy là đang muốn July tung hứng cùng đúng không? Sẵn sàng luôn! 🤹‍♂️',
    'Miệng thì nói bình thường chứ mặt chắc đang đắc ý lắm ha! 😌😜',
    'Kịch bản này hơi quen nha, tập tiếp theo có twist không? 🎬😂',
    'Chào mừng đến với chuyên mục: Hôm nay bạn lại có chuyện gì vui! 📺✨',
    'Đùa chút thôi chứ bạn vẫn xịn lắm nha! 😎👍',
    'Nếu lầy lội là một môn thi, chắc bạn cầm huy chương vàng rồi! 🥇🤣',
    'Này nha, nói nhỏ thôi không bàn phím cười rung bây giờ! ⌨️😆',
    'July đọc mà tưởng đang xem phim hài sitcom luôn á! 🎭😂',
    'Tâm hồn ăn uống và tâm hồn hóng hớt đang hoạt động 200% công suất! 🔥🍿',
    'Câu này chấm 9,5 điểm vì thiếu mỗi hiệu ứng vỗ tay! 👏😄',
  ];

  const JB_V2_COMFORT = [
    'Mình hiểu là lúc này mọi thứ hơi nặng nề. Bạn cứ thở chậm lại một chút, không cần phải vội ổn ngay đâu 🌿.',
    'Nếu hôm nay chưa như ý, bạn vẫn được phép mệt và nghỉ ngơi nha ☕🤍.',
    'Nghe bạn kể mà thấy thương bạn thật. Nói ra được một phần cho nhẹ lòng là tốt rồi 🫧.',
    'Đừng tự trách bản thân quá nhiều nhé, ai cũng có những ngày chậm nhịp hoặc vấp váp một chút 🌻.',
    'Thử uống một ngụm nước mát, thả lỏng hai vai xuống một chút xem có dễ thở hơn không nha 💧.',
    'Mình không thay thế được người thân ngoài đời, nhưng mình vẫn luôn sẵn sàng lắng nghe bạn kể tiếp ở đây 🫶.',
    'Một chuyện chưa suôn sẻ không có nghĩa là tất cả đều hỏng đâu. Mình gỡ từng chút một nha 🌙.',
    'Nếu thấy áp lực kéo dài quá, thử chia sẻ thêm với bố mẹ, thầy cô hoặc một người bạn đáng tin nhé 🤝.',
    'Hôm nay bạn đã cố gắng nhiều rồi. Tự thưởng cho mình vài phút yên tĩnh nghe bài nhạc yêu thích nhé 🎧.',
    'Cảm xúc buồn, tủi thân hay bực bội đều là phản ứng bình thường thôi. Đừng kìm nén hết trong lòng nha 🌧️→🌈.',
    'Khi nào muốn kể tiếp thì cứ nhắn, còn chưa muốn nói nhiều thì cứ ngồi nghỉ chút cũng được 😌.',
    'Bạn đang đối diện với chuyện không dễ chút nào. Hãy tử tế với chính mình hơn một xíu nha 🤍.',
    'Mình nghe nè. Bạn thấy điều gì đang làm bạn khó chịu nhất trong chuyện này? 💬',
    'Đôi khi chỉ cần một giấc ngủ đủ cũng giúp đầu óc nhẹ hơn hẳn vào sáng mai đó 🛌✨.',
    'Dù mọi thứ đang rối, bạn vẫn có quyền chọn dừng lại nghỉ một nhịp rồi mới tính tiếp ⏸️🌿.',
  ];

  const JB_V2_ENCOURAGE = [
    'Cứ đi từng bước nhỏ thôi nha! Mỗi bước nhỏ cộng lại là cả một chặng đường dài đó 🚀💪',
    'Hôm nay làm được 70% theo sức mình vẫn giỏi hơn là bỏ cuộc giữa chừng! 🔥',
    'Đừng nhìn cả núi việc cùng lúc cho ngợp, chọn đúng 1 việc nhỏ nhất làm trước đi nào 🎯',
    'Sai thì sửa, vấp thì đứng dậy phủi bụi đi tiếp thôi! Bạn làm được mà ⭐',
    'Nghỉ ngơi đúng lúc cũng là cách nạp pin để đi tiếp bền hơn, không phải lười đâu nha 🔋✨',
    'Tin vào quá trình tự học và nỗ lực của bạn thêm chút nữa đi! 📈😄',
    'Tiến bộ chậm một xíu vẫn là đang tiến về phía trước! Đừng so sánh mình với người khác quá nhiều nha 🐢🏁',
    'Làm xong việc này rồi tự thưởng một món ngon hoặc vài phút giải lao nhé! 🧋🎉',
    'Bắt đầu mới là phần khó nhất, bạn bắt đầu được là đã thắng một nửa rồi đó! 🏁🔥',
    'Đừng quên uống nước và chớp mắt thư giãn khi học/làm lâu nha! 👀💧',
    'Mỗi lần vượt qua một đoạn khó là bạn lại có thêm kinh nghiệm mới rồi! 🧠💡',
    'July cổ vũ bạn hết mình luôn nè! Cố lên nha! 📣🌟',
  ];

  const JB_V2_RIDDLES = [
    { q: 'Cái gì càng rửa càng bẩn?', a: 'Là nước đó! 💧😄' },
    { q: 'Cái gì có cổ mà không có miệng?', a: 'Là cái áo! 👕😆' },
    { q: 'Cái gì đập thì sống, không đập thì chết?', a: 'Là trái tim! 💓✨' },
    { q: 'Cái gì đi nằm, đứng nằm, nhưng nằm thì lại đứng?', a: 'Là bàn chân! 🦶😂' },
    { q: 'Cái gì luôn ở phía trước nhưng bạn không bao giờ chạm tới được?', a: 'Là tương lai! 🔮🌟' },
    { q: 'Con gì mang được cả một khúc gỗ lớn mà không mang được một hòn sỏi nhỏ?', a: 'Là con sông! 🌊😄' },
    { q: 'Cái gì có rất nhiều chữ nhưng không có chữ cái nào?', a: 'Là quyển sách? Không, là… hộp thư hoặc từ điển? Đáp án vui: Cái gì có chữ 'rất nhiều'? Thôi đáp án chuẩn là: Từ điển chứa nhiều chữ, còn cái không có chữ cái là chiếc lá rụng! 🍃😜' },
    { q: 'Bánh gì không ăn được nhưng ai cũng muốn có?', a: 'Bánh xe? Không, đáp án vui là… Bánh quy? À là bánh lái… thôi là Bánh xe mới chạy được xe nha! 🚲😆' },
    { q: 'Cái gì bạn không mượn mà phải trả?', a: 'Lời cảm ơn! Hoặc là… hơi thở khi hít vào rồi thở ra! 🌬️😄' },
    { q: 'Con gì không có chân mà vẫn leo được lên cao?', a: 'Là con diều hoặc con tàu vũ trụ? Đáp án dân gian là con ốc sên (có thân trượt) hoặc… con đường! 🛤️😂' },
    { q: 'Cái gì càng lấy đi càng lớn lên?', a: 'Cái hố! 🕳️😎' },
    { q: 'Cái gì có mặt mà không có mũi, có tay mà không có chân?', a: 'Cái đồng hồ! ⏰✨' },
    { q: 'Tháng nào trong năm chỉ có 28 ngày?', a: 'Tháng nào mà chả có ngày 28! 📅🤣' },
    { q: 'Cái gì khi bạn gọi tên nó là nó biến mất?', a: 'Sự im lặng! 🤫✨' },
    { q: 'Cái gì màu đen khi sạch và màu trắng khi bẩn?', a: 'Cái bảng đen! 🖤🤍' },
  ];

  const JB_V2_JOKES = [
    'Tại sao máy tính hay bị cảm lạnh? Vì nó mở nhiều Windows quá đó! 💻🤧😂',
    'Bác sĩ: Bạn bị thiếu ngủ rồi. Bệnh nhân: Không bác sĩ, con chỉ thiếu… thời gian ngủ thôi! 😴🤣',
    'Học sinh: Thưa cô, con không làm bài được vì… bút hết mực. Cô: Bút con đâu? Học sinh: Con quên ở nhà ạ! ✏️😅',
    'Tại sao lập trình viên lại nhầm giữa Halloween (Oct 31) và Giáng sinh (Dec 25)? Vì hệ bát phân Oct 31 = hệ thập phân Dec 25! 🤓🎃🎄',
    'Cá mập thích ăn gì nhất? Chắc chắn không phải… cá mập con! Mà là cá bơi chậm nhất! 🦈😆',
    'Nếu bạn buồn, hãy nhớ: ít nhất bạn không phải con muỗi vừa đáp xuống màn hình thì bị tắt nguồn! 🦟😂',
    'Một ngày không có cười giống như ngày không có trà sữa — vẫn sống được nhưng hơi thiếu topping! 🧋😄',
    'Tôi định đi ngủ sớm lúc 10 giờ. Rồi tôi mở điện thoại xem đồng hồ. Bây giờ là 1 giờ sáng! 📱🦉🤣',
    'Tại sao con gà lại đi qua đường? Để sang bên kia đường chứ làm gì nữa! 🐔😆',
    'Sáng nào cũng tự hứa tối nay sẽ ngủ sớm, tối nào cũng tự hỏi sao giờ này mình còn tỉnh! 🌙😂',
  ];

  const JB_V2_LOVE = [
    { keys: 'crush|thich tham|de y mot nguoi|nho nguoi ta|tim dap nhanh', replies: ['Ồ, thích thầm ai đó lúc nào cũng làm tâm trạng lên xuống như tàu lượn ha! 💓🎢 Người đó có điểm gì làm bạn để ý vậy?', 'Cảm giác mong tin nhắn của người ta vừa hồi hộp vừa dễ thương ghê! ✨ Hai bạn có hay nói chuyện chung không?', 'Chuyện thích một người luôn có nhiều cảm xúc lắm 🌸 Bạn thấy mình thoải mái hơn khi nhắn tin hay khi nói chuyện trực tiếp?'] },
    { keys: 'seen|khong rep|rep cham|im lang|lanh nhat', replies: ['Bị rep chậm hay im lặng đôi khi làm mình suy nghĩ nhiều thật 💭. Có thể người ta đang bận, mệt hoặc chưa biết nói gì thôi, mình không thể đoán chắc được ý họ đâu.', 'Lúc người kia ít nhắn hơn, lòng dễ chùng xuống ha 🫧 Bạn định hỏi thăm nhẹ nhàng hay chờ thêm chút thời gian?', 'Mỗi người có thói quen nhắn tin và nhịp sinh hoạt khác nhau. Điều gì đang làm bạn băn khoăn nhất lúc này? 💬'] },
    { keys: 'gian nhau|cai nhau|hieu lam|bat dong', replies: ['Cãi nhau hay hiểu lầm lúc nào cũng mệt lòng hết 🌧️. Khi hai bên bình tĩnh lại thì nói chuyện dễ hiểu nhau hơn nhiều.', 'Trong chuyện hiểu lầm, cả hai thường đều có lý do riêng. Bạn muốn kể rõ chuyện vừa xảy ra không? 🤍', 'Chưa cần vội phân đúng sai đâu, bạn thấy cảm xúc của mình bây giờ đang nghiêng về bực hay buồn hơn?'] },
    { keys: 'bi tu choi|that tinh|chia tay|khong thanh', replies: ['Nghe buồn thật sự 🫧 Chuyện tình cảm không như mong đợi luôn cần thời gian để nguôi ngoai.', 'Đừng vội ép mình phải quên ngay nha. Cứ làm những việc khiến bạn thấy dễ chịu hơn từng chút một 🌿.', 'Nếu muốn kể cho vơi bớt thì mình nghe nè, còn muốn đổi chủ đề sang chuyện vui hay đố vui cũng được luôn! ☕'] },
    { keys: 'so khong hop|khong biet nguoi ta nghi gi|boi roi tinh cam', replies: ['Vì mình không thể đọc được suy nghĩ của người khác nên băn khoăn là điều rất tự nhiên 💭.', 'Cứ giữ sự chân thành và thoải mái là dễ nhất. Bạn thấy mối quan hệ này hiện đang mang lại niềm vui hay áp lực nhiều hơn? 🌿'] },
    { keys: 'di choi vui|duoc quan tam|duoc tang qua|hanh phuc tinh cam', replies: ['Nghe dễ thương và vui lây luôn đó! 🎉✨ Khoảnh khắc nào làm bạn nhớ nhất hôm nay?', 'Có những kỷ niệm nhỏ thôi mà nhớ hoài ha! 🌸 Chúc hai bạn luôn giữ được sự vui vẻ và tôn trọng nhau nha.'] },
  ];

  const JB_V2_DAILY_FAQ = [
    ['an sang|bua sang', 'Buổi sáng ăn gì ngon nè? 🍳 Bánh mì, phở, bún hay xôi đây? Đừng bỏ bữa sáng nha!'],
    ['an trua|bua trua', 'Trưa nay ăn món gì cho chắc bụng đây? 🍚 Nhớ ăn thêm chút rau cho mát người nha 🥗'],
    ['an toi|bua toi', 'Buổi tối ăn vừa đủ thôi cho nhẹ bụng dễ ngủ nè! 🍲 Bạn nấu hay mua ngoài?'],
    ['an vat|banh trang tron|ca vien chien', 'Nghe tới ăn vặt là thấy cái bụng bắt đầu lên tiếng rồi đó! 🍢😋 Nay bạn thèm món gì?'],
    ['tra sua|hong tra|matcha|cafe|ca phe', 'Một ly nước ngon đúng là cứu tinh giữa ngày! 🧋☕ Bạn thích ít đường hay full ngọt?'],
    ['uong nuoc|khat nuoc', 'Uống ngay một ngụm nước mát đi nào! 💧 Đừng đợi khát khô cổ mới uống nha.'],
    ['thich an cay|an ot', 'Đội ăn cay điểm danh! 🌶️🔥 Nhưng cay vừa vừa thôi cho đỡ đau bụng nha.'],
    ['khong an duoc hanh|ghet hanh', 'Hội không ăn hành điểm danh gấp! 🙅‍♂️🧅 Mình ghi nhận rồi nha!'],
    ['thich an ngot|do ngot', 'Đồ ngọt giúp đổi tâm trạng nhanh lắm 🍰🍩 Lâu lâu tự thưởng một chút là hết ý!'],
    ['di hoc|den truong|lop hoc', 'Chuyện trường lớp hôm nay sao rồi? 📚 Có môn nào làm bạn hào hứng hay ngáp ngắn ngáp dài không? 🥱'],
    ['kiem tra|thi cu|on thi|bai kiem tra', 'Thi cử tới gần dễ căng thẳng lắm ✍️ Cứ ôn từng phần nhỏ rồi nghỉ ngắn, đừng thức trắng đêm nha! 💪'],
    ['bai tap|homework|deadline', 'Deadline dí sát nút rồi hả? 🏃‍♂️💨 Bắt đầu từ câu dễ nhất lấy đà đi nào!'],
    ['diem cao|duoc diem tot|qua mon', 'Quá xịn luôn!! 🎉🏆 Công sức bỏ ra được đền đáp rồi, ăn mừng nhẹ thôi nào! 🥳'],
    ['diem thap|lam bai khong tot|sai roi', 'Một bài chưa tốt không quyết định tất cả đâu nha 🌿 Xem lại chỗ nhầm rồi lần sau phục thù! 💪'],
    ['giao vien|thay co', 'Có thầy cô tâm lý thì đi học vui hơn hẳn ha! 🎓 Hôm nay có chuyện gì vui ở lớp không?'],
    ['ban cung ban|ban than|ban be', 'Có đứa bạn hợp cạ nói chuyện là cười cả ngày luôn! 😆 Nay tụi bạn có bày trò gì không?'],
    ['nghi he|nghi tet|ngay le', 'Nghỉ lễ/nghỉ hè là lúc nạp lại năng lượng tuyệt nhất! 🏖️ Bạn có kế hoạch đi đâu chơi chưa?'],
    ['di lam|cong so|van phong|ca lam', 'Đi làm vất vả rồi! 💼 Nhớ nghỉ trưa đầy đủ và tách bạch lúc làm với lúc nghỉ nha ☕'],
    ['tang ca|lam them|overtime', 'Tăng ca mệt lắm luôn 😮‍💨 Xong việc nhớ về nghỉ ngơi sớm nha bạn!'],
    ['game|choi game|leo rank|gank', 'Game thủ điểm danh! 🎮⚔️ Nay thắng chuỗi hay lại bị đồng đội bóp đó? 😂'],
    ['minecraft|sinh ton|xay nha', 'Minecraft là chân ái sáng tạo! 🧱🌳 Bạn thích xây nhà đẹp hay đi săn rồng hơn?'],
    ['lien quan|toc chien|lmht|lol', 'Chơi MOBA thì giữ cái đầu lạnh nha! ❄️ Đừng để combat xong lại tụt mood 😄'],
    ['roblox|blox fruit', 'Roblox nhiều map vui xỉu luôn! 🕹️ Bạn hay chơi map nào nhất?'],
    ['nghe nhac|playlist|tai nghe', 'Âm nhạc đúng là liều thuốc chữa lành nhanh nhất! 🎧🎶 Bạn đang nghe thể loại gì?'],
    ['xem phim|netflix|anime|hoat hinh', 'Đang cày phim gì hay ho vậy? 🍿🎬 Kể nhẹ không spoil nha!'],
    ['doc sach|doc truyen|manga|comic', 'Đọc sách/truyện giúp tạm quên thế giới bên ngoài luôn 📚✨ Bạn mê bộ nào nhất?'],
    ['ve tranh|sketch|design|thiet ke', 'Dân sáng tạo đây rồi! 🎨🖌️ Vẽ xong thấy ưng ý là vui cả ngày ha!'],
    ['chup anh|check in|selfie', 'Chụp được tấm ảnh ưng ý đúng là đã cái nư! 📸✨'],
    ['the thao|bong da|cau long|chay bo|tap gym', 'Chăm vận động là quá xịn luôn! ⚽🏃‍♂️💪 Xong nhớ giãn cơ cho đỡ mỏi nha.'],
    ['thoi trang|phoi do|mua do', 'Phối đồ hợp gu bước ra đường cũng tự tin hẳn! 👟✨ Bạn thích style tối giản hay nổi bật?'],
    ['du lich|di bien|di nui|da lat|phu quoc', 'Nghe tới đi chơi là muốn xách balo lên liền! ✈️🏝️⛰️ Bạn mê biển xanh hay núi mát?'],
    ['nuoi meo|con meo|hoang thuong|sen', 'Hội mê mèo điểm danh! 🐱💛 Bé nhà bạn có hay làm trò ngủ gật hay phá đồ không?'],
    ['nuoi cho|con cho|cun cung', 'Cún lúc nào cũng nhiệt tình chào đón chủ hết á! 🐶💕'],
    ['troi mua|mua roi|mua to', 'Trời mưa se lạnh nghe tiếng mưa rơi chill lắm luôn 🌧️☕ Ra đường nhớ mặc áo mưa nha!'],
    ['troi nang|nang nong|oi buc', 'Nắng nóng thế này thì hạn chế ra đường giữa trưa nha ☀️🥵 Nhớ mang mũ với uống nhiều nước!'],
    ['troi lanh|gio mua|ret', 'Trời lạnh nhớ mặc ấm cổ và mang vớ nha 🧣🧤 Ngủ cuộn chăn là đỉnh nhất!'],
    ['mat ngu|khong ngu duoc|tran troc', 'Nằm mãi chưa ngủ được khó chịu lắm 🌙 Thử đặt điện thoại xuống, hít thở sâu 4-7-8 xem sao nha 🫧'],
    ['ngu nuong|khong muon day', 'Cảm giác kéo chăn ngủ tiếp lúc báo thức kêu đúng là khó cưỡng! 🛌😂'],
    ['ac mong|mo thay', 'Gặp ác mộng làm mình giật mình thật 😮‍💨 Uống ngụm nước mát đi, chỉ là giấc mơ thôi mà!'],
    ['stress|cang thang|ap luc', 'Áp lực dồn lại dễ mệt đầu lắm 🌿 Viết tạm ra giấy 1-2 việc cần giải quyết trước cho đỡ rối nha 📝'],
    ['tu ti|so sai|khong tu tin', 'Ai cũng có điểm chưa hoàn hảo hết á, đừng khắt khe với mình quá nha 🌻 Bạn có điểm mạnh riêng mà!'],
    ['biet on|hanh phuc nho', 'Trân trọng những niềm vui nhỏ mỗi ngày giúp lòng bình yên hơn nhiều đó ✨🤍'],
    ['muc tieu|ke hoach|du dinh', 'Có mục tiêu rõ ràng là đi nhanh hơn hẳn! 🎯 Bạn đang ấp ủ dự định gì sắp tới?'],
    ['sinh nhat|happy birthday|snvv', 'Chúc mừng sinh nhật nha!! 🎂🎉🎈 Chúc bạn tuổi mới thật nhiều sức khỏe, niềm vui và thành công!'],
    ['nam moi|tet|giao thua', 'Chúc mừng năm mới! 🎆🧧 An khang, vui vẻ và mọi điều tốt đẹp sẽ đến với bạn nha!'],
    ['giang sinh|noel|christmas', 'Giáng sinh an lành và ấm áp nha! 🎄🎅🎁'],
    ['cam on|thanks|tks|iu ban', 'Không có gì đâu nè! 😊✨ Luôn sẵn sàng trò chuyện cùng bạn!'],
    ['xin loi|sorry', 'Không có chi nha, thoải mái đi! 😌👍'],
    ['tam biet|bye|gap lai sau', 'Tạm biệt nha! 👋✨ Hẹn gặp lại bạn lần tới, chúc một ngày thật tốt lành!'],
    ['haha|hehe|hihi|kkk|cuoi xiu', 'Cười tươi vậy là năng lượng lên rồi đó! 😂✨'],
    ['wow|oi gioi|dinh qua|xin xo', 'Đỉnh chóp luôn đúng không! 🤩🔥'],
    ['ok|oke|okay|u|uhm|vang', 'Oke luôn nha! 👌😄'],
    ['hoi cham|thac mac|tai sao', 'Bạn cứ nói rõ thêm chút xíu, mình cùng gỡ rối nha! 🤔💡'],
    ['ke chuyen|chuyen vui|tam su dem khuya', 'Kéo ghế ngồi xuống đi, mình nghe nè! 🪑☕ Hôm nay có chuyện gì trong lòng?'],
    ['chuc may man|good luck', 'Chúc bạn thật nhiều may mắn và thuận lợi nha! 🍀✨'],
  ];

  const JB_V2_CHECKINS = [
    'Hôm nay bạn đã ăn gì ngon chưa nè? 🍜😊',
    'Từ sáng tới giờ có chuyện gì làm bạn mỉm cười chưa? ✨',
    'Chấm điểm năng lượng của bạn hôm nay từ 1 tới 10 xem nào! 🔋',
    'Bạn có đang trì hoãn một việc nào nhỏ nhỏ không? Khai thật đi! 👀😜',
    'Hôm nay bạn uống đủ nước chưa đó? Nhắc nhẹ nha! 💧',
    'Có bài hát nào đang phát lặp đi lặp lại trong đầu bạn không? 🎶',
    'Nếu bây giờ được dịch chuyển tới một nơi bất kỳ, bạn chọn đâu? ✈️',
    'Dạo này bạn ngủ có ngon giấc không? 🌙🛌',
    'Cuối tuần này bạn có dự định gì thú vị chưa? 🎉',
    'Món đồ ăn vặt số 1 trong lòng bạn là gì? 🍟🧋',
    'Hôm nay trời chỗ bạn nắng đẹp hay nhiều mây? 🌤️',
    'Có bộ phim nào bạn xem rồi mà muốn giới thiệu không? 🍿',
    'Bạn là team dậy sớm ngắm bình minh hay team cú đêm? 🌅🦉',
    'Gần đây bạn học được mẹo hay điều gì mới không? 💡',
    'Lúc rảnh rỗi bạn thích ở nhà chill hay đi ra ngoài chơi? 🏠🌳',
  ];

  const JB_V2_COMPLIMENTS = [
    'Cách bạn chia sẻ nghe rất dễ thương và chân thành luôn! ✨',
    'Bạn kiên trì tới đây là đáng nể lắm đó! 💪🌟',
    'Góc nhìn của bạn thú vị ghê! 💡😄',
    'Mình thích năng lượng tích cực bạn mang lại hôm nay! 🎉',
    'Bạn biết lắng nghe cảm xúc của chính mình là điều rất tốt đó! 🌿',
    'Chỉ cần giữ nhịp đều đặn như vậy là quá ổn áp rồi! 🚀',
    'Không phải ai cũng chịu dành thời gian suy nghĩ kỹ như bạn đâu! 🧠✨',
    'Hôm nay bạn đã làm tốt hơn hôm qua một chút rồi! 📈👏',
  ];

  const JB_V2_SELF_CARE_TIPS = [
    '💡 Mẹo nhỏ: Thử áp dụng quy tắc 20-20-20: cứ 20 phút nhìn màn hình thì nhìn xa 20 feet (~6m) trong 20 giây cho đỡ mỏi mắt nhé!',
    '💧 Mẹo nhỏ: Đặt sẵn một chai nước ngay bàn học/làm việc để nhớ uống đều hơn.',
    '🌿 Mẹo nhỏ: Khi thấy rối, hãy viết 3 việc cần làm ra giấy và gạch từng dòng sau khi xong.',
    '🎧 Mẹo nhỏ: Nghe nhạc không lời hoặc tiếng mưa rơi giúp tập trung dễ hơn nhiều đó.',
    '🛌 Mẹo nhỏ: Giảm ánh sáng màn hình trước khi ngủ 30 phút để dễ vào giấc hơn.',
    '🚶 Mẹo nhỏ: Đứng dậy đi lại và vươn vai 2 phút mỗi tiếng giúp lưng đỡ mỏi hẳn!',
    '🌬️ Mẹo nhỏ: Hít vào 4 giây, giữ 4 giây, thở ra 4 giây khi thấy hồi hộp hoặc bực bội.',
  ];

  const JB_V2_SHORT_REACTIONS = [
    'Òa, nghe cuốn thật sự! 😲✨',
    'Thế á? Kể tiếp đi nào! 👀🍿',
    'Quá hợp lý luôn! 👍😄',
    'Ừa, mình hiểu ý bạn rồi nè! 🤝',
    'Nghe xong thấy cũng có lý đó! 🤔💡',
    'Haha, đúng chất luôn! 😂🎉',
    'Ui, vậy thì tuyệt quá còn gì! 🥳',
    'Ồ, bất ngờ nhẹ luôn á! 😮✨',
    'Cũng đáng suy nghĩ ha! 💭',
    'Chốt đơn ý tưởng đó luôn! 📝🚀',
  ];

  const JB_V2_FALLBACK_CONVERSATIONAL = [
    'Nghe cũng thú vị đó! Bạn muốn kể thêm chi tiết hay hỏi gì về July không nè? 😊',
    'Mình đang nghe đây 💬. Bạn có thể nói rõ hơn chút xíu để mình bắt sóng chuẩn hơn nha!',
    'Ủa, câu này nghe mới lạ ghê! ✨ Bạn muốn tâm sự, đố vui hay cần giúp đỡ về trang web July?',
    'Mình chưa hiểu hết ý câu này lắm 😅, bạn diễn đạt lại theo cách khác giúp mình nhé!',
    'Ghi nhận nè! 👀 Nếu là chuyện đời thường thì kể tiếp đi, còn hỏi chức năng web thì mình tra ngay cho!',
  ];

  const JB_V2_FLOWS = {
    tam_su_sau: {
      on: 'tam su|co chuyen buon|nang long|khong ai hieu|buc boi|met moi tinh than',
      open: [
        'Mình nghe bạn đây 🫶. Hôm nay có chuyện gì làm bạn nặng lòng vậy?',
        'Kéo ghế ngồi đây chút nhé ☕. Bạn muốn kể từ đầu hay kể đoạn khó chịu nhất trước?'
      ],
      follow: [
        'Ừ, cảm xúc đó dễ hiểu mà 🌿. Bạn thấy điều gì đang làm bạn bận tâm nhất lúc này?',
        'Cảm ơn bạn đã chia sẻ nha 🤍. Sau chuyện đó thì bạn mong mọi thứ diễn ra như thế nào?',
        'Nếu cần nghỉ một chút thì cứ nghỉ nha. Có ai ngoài đời bạn tin tưởng để tâm sự thêm không?'
      ]
    },
    giai_tri: {
      on: 'choi gi vui|giai tri|xa stress|lam gi cho vui',
      open: [
        'Xả stress chút thôi nào! 🎮 Bạn thích chơi đố vui, nghe chuyện cười hay tám chuyện nhảm đây? 😂',
        'Tới giờ giải trí rồi! 🎉 Nhắn "đố vui" hoặc "kể chuyện cười" để July mở màn nha!'
      ],
      follow: [
        'Vui chưa nè? 😄 Muốn thêm một câu nữa không hay đổi sang chủ đề khác?',
        'Độ giải trí hôm nay chấm mấy điểm đây bạn? ⭐😂'
      ]
    },
    dinh_huong_hoc: {
      on: 'hoc sao cho hieu qua|cach hoc|on bai|tap trung hoc',
      open: [
        'Học tập thì thử chia 25 phút học – 5 phút nghỉ (Pomodoro) xem sao nha! ⏱️📚 Bạn đang ôn môn gì vậy?',
        'Mẹo dễ vào bài nhất là học xong tự giảng lại bằng lời của mình đó! 💡 Bạn đang gặp khó ở phần nào?'
      ],
      follow: [
        'Cứ từng phần nhỏ một là xong hết á! 💪 Nhớ đừng bỏ quên giấc ngủ nha.',
        'Cần July cổ vũ hay nhắc nghỉ giải lao mắt thì cứ nhắn nhé! 👀💧'
      ]
    },
    an_uong_fun: {
      on: 'an gi bay gio|khong biet an gi|goi y mon an|thèm an',
      open: [
        'Đề cử nhanh nè: Cơm tấm 🍚, Bún bò 🍜, Phở nóng 🍲, hay Trà sữa + ăn vặt 🧋🍢? Bạn chốt món nào?',
        'Đói thì phải ăn liền! 😋 Nay bạn thích món nước nóng hổi hay món khô đậm đà?'
      ],
      follow: [
        'Chốt món đó là hợp lý quá luôn! Ăn ngon miệng nha! 😋✨',
        'Nhớ ăn thêm chút rau hoặc trái cây cho cân bằng nha! 🥗🍎'
      ]
    }
  };

  const jbV2CheckWebIntent = (t) => {
    return has2(t, 'treo voice|afk|shortcut|shortcuts|kho anh|keyframe|timeline|rich presence|giao dien|tai khoan|cong dong|mui gio|dang nhap|nhat ky|hinh nen|anh nen|nut|the|tong quan|ho so|discord|luu ngay')
      && has2(t, 'bat|tat|cach|lam sao|o dau|la gi|loi|xoa|them|doi|chinh|sua|chep|co that|demo');
  };

  const jbV2ReplyRiddle = () => {
    const item = JB_V2_RIDDLES[jbV2State.riddleIdx % JB_V2_RIDDLES.length];
    jbV2State.riddleIdx++;
    return `🧩 Đố vui nè: ${item.q}\n(Đáp án: ${item.a})`;
  };

  const jbV2ReplyJoke = () => {
    const line = JB_V2_JOKES[jbV2State.jokeIdx % JB_V2_JOKES.length];
    jbV2State.jokeIdx++;
    return `😂 ${line}`;
  };

  const jbV2ReplyTease = () => {
    const line = JB_V2_TEASE[jbV2State.teaseIdx % JB_V2_TEASE.length];
    jbV2State.teaseIdx++;
    return jbNameTag(line);
  };

  const jbV2ReplyTip = () => {
    const line = JB_V2_SELF_CARE_TIPS[jbV2State.tipIdx % JB_V2_SELF_CARE_TIPS.length];
    jbV2State.tipIdx++;
    return line;
  };

  const jbV2Talk = (q) => {
    jbV2State.turnCount++;
    const t = norm(q);

    // An toàn nghiêm túc nếu có dấu hiệu tự hại / khủng hoảng
    if (has2(t, 'tu tu|tu sat|muon chet|khong muon song|chang muon song|ket thuc cuoc doi|tu lam dau|rach tay')
        && !has2(t, '(doi|met|nong|lanh|buon ngu|tuc|so|cuoi) muon chet')) {
      return null; // để logic an toàn gốc trong talk() xử lý nghiêm túc
    }

    // Ưu tiên hỗ trợ web July nếu người dùng hỏi trực tiếp về tính năng
    if (jbV2CheckWebIntent(t)) {
      jbV2State.lastTopic = null;
      return null;
    }

    // Đố vui / kể chuyện cười / trêu chọc / mẹo chăm sóc bản thân
    if (has2(t, 'do vui|cau do|do di|do july')) { jbV2State.lastTopic = 'giai_tri'; return jbV2ReplyRiddle(); }
    if (has2(t, 'chuyen cuoi|ke chuyen cuoi|ke dua|hai huoc')) { jbV2State.lastTopic = 'giai_tri'; return jbV2ReplyJoke(); }
    if (has2(t, 'treu minh|treu toi|ca khia|pha tro')) { jbV2State.lastTopic = 'giai_tri'; return jbV2ReplyTease(); }
    if (has2(t, 'meo nho|meo song|bi kip|suc khoe|tu cham soc')) { return jbV2ReplyTip(); }
    if (has2(t, 'hoi tham|sao roi|hom nay the nao')) { return jbPickFresh(JB_V2_CHECKINS); }
    if (has2(t, 'khen minh|khen toi|dong vien|tiep suc|co len')) { return jbPickFresh(JB_V2_ENCOURAGE); }
    if (has2(t, 'an ui|tui than|khong ai hieu|buon qua|buon lam')) { jbV2State.mood = 'down'; jbV2State.lastTopic = 'tam_su_sau'; return jbPickFresh(JB_V2_COMFORT); }

    // Tình huống tình cảm / crush / bạn bè
    for (const sc of JB_V2_LOVE) {
      if (has2(t, sc.keys)) {
        jbV2State.lastTopic = 'tam_su_sau';
        return jbPickFresh(sc.replies);
      }
    }

    // Các mạch chuyện có nối tiếp
    if (jbV2State.lastTopic && JB_V2_FLOWS[jbV2State.lastTopic]) {
      if (has2(t, 'doi chuyen|thoi|bo qua|chuyen khac')) {
        jbV2State.lastTopic = null;
        return jbNameTag('Oke nha! 👌 Đổi gió nè, bạn muốn đố vui, nghe chuyện cười hay tâm sự gì? ✨');
      }
      const curFlow = JB_V2_FLOWS[jbV2State.lastTopic];
      if (t.trim().split(' ').length <= 12) {
        return jbPickFresh(curFlow.follow);
      }
    }
    for (const [fid, fdata] of Object.entries(JB_V2_FLOWS)) {
      if (has2(t, fdata.on)) {
        jbV2State.lastTopic = fid;
        return jbPickFresh(fdata.open);
      }
    }

    // Nếu câu quá ngắn sau khi trò chuyện thì phản hồi ngắn tự nhiên kèm icon
    if (t.trim().split(' ').length <= 2 && jbV2State.turnCount > 1) {
      if (has2(t, 'co|u|uh|ok|oke|vang')) return jbPickFresh(JB_V2_SHORT_REACTIONS);
    }

    return null;
  };

  // Nạp toàn bộ FAQ mở rộng V2 kèm icon vui nhộn vào FAQ gốc (không xóa câu cũ)
  for (const pair of JB_V2_FAQ_GREETINGS) FAQ.push(pair);
  for (const pair of JB_V2_DAILY_FAQ) FAQ.push(pair);

  // ===== KHO CÂU THOẠI THEO CHỦ ĐỀ MỞ RỘNG =====
  // --- Chủ đề: Tình cảm & Bạn bè ---
  FAQ.push(['lam sao de ket ban|muon co them ban', 'Bắt đầu từ những câu hỏi thăm đơn giản về sở thích chung là dễ nhất đó! 😊🤝']);
  FAQ.push(['ban be xa dan|mat ket noi ban be', 'Lớn lên mỗi người bận một nhịp khác nhau, lâu lâu nhắn hỏi thăm lại một câu cũng quý lắm 🌿.']);
  FAQ.push(['bi bo roi|khong duoc ru di choi', 'Cảm giác bị lạc nhịp với nhóm bạn không dễ chịu chút nào 🫧. Bạn có thể hỏi nhẹ hoặc tìm thêm hoạt động hợp sở thích nha.']);
  FAQ.push(['nguoi yeu cu|nho nguoi cu', 'Nhớ kỷ niệm cũ là chuyện bình thường thôi 🌙. Cứ cho thời gian làm nhiệm vụ của nó nhé.']);
  FAQ.push(['ngai ngung|nhut nhat|khong dam noi', 'Ngại chút xíu không sao đâu! 😳 Cứ bắt đầu bằng một nụ cười hoặc câu chào ngắn là ổn.']);
  // --- Chủ đề: Học tập & Kỹ năng ---
  FAQ.push(['mat tap trung|khong tap trung duoc', 'Thử cất điện thoại sang phòng khác 25 phút thôi, hiệu quả tăng vọt luôn đó! 📵⏱️']);
  FAQ.push(['ghi chep|take note|so tay', 'Dùng bút highlight màu nhẹ và ghi từ khóa chính giúp ôn lại nhanh hơn nhiều 📝✨.']);
  FAQ.push(['hoc tieng anh hieu qua|luyen nghe', 'Nghe podcast/video chủ đề bạn thích có phụ đề tiếng Anh rồi nhại lại là siêu vui! 🎧🇬🇧']);
  FAQ.push(['hoc lap trinh|code kho qua', 'Mới đầu ai cũng thấy rối bug hết á! 🐛 Gỡ từng lỗi nhỏ một là tay nghề lên vèo vèo thôi 💻🚀']);
  FAQ.push(['so thuyet trinh|dung truoc dam dong', 'Tập nói trước gương 2 lần rồi hít thở sâu trước khi lên, bạn sẽ tự tin hơn hẳn! 🎤💪']);
  // --- Chủ đề: Sở thích & Đời sống ---
  FAQ.push(['nau an|tu nau|vao bep', 'Tự tay nấu được món ăn ngon là cảm giác siêu tự hào luôn! 👨‍🍳🍳']);
  FAQ.push(['don phong|don nha', 'Bật nhạc xập xình lên rồi dọn phòng theo từng góc nhỏ là nhanh cực kỳ! 🎵🧹']);
  FAQ.push(['trong cay|cay canh|tuoi cay', 'Chăm một chậu cây nhỏ trên bàn nhìn xanh mát con mắt lắm! 🪴🌱']);
  FAQ.push(['ve sinh|rua mat|skincare', 'Rửa mặt sạch sẽ với ngủ đủ giấc là nền tảng đơn giản nhất luôn! 🫧✨']);
  FAQ.push(['chay bo|tap the duc', 'Chỉ cần đi bộ 15-20 phút mỗi chiều thôi là đầu óc thoáng hơn nhiều! 👟🌳']);

  // ===== THƯ VIỆN MẪU CÂU GIAO TIẾP PHONG PHÚ (EMOJI & ĐA SẮC THÁI) =====
  const JB_V2_MOOD_BANK = {
    vui: [
      '😄 Nghe tin vui này là thấy cả ngày tươi sáng hơn hẳn!',
      'Nghe tin vui này là thấy cả ngày tươi sáng hơn hẳn! 😄',
      '😄 Nghe tin vui này là thấy cả ngày tươi sáng hơn hẳn! Nhớ giữ gìn sức khỏe nha!',
      '😄 Nghe tin vui này là thấy cả ngày tươi sáng hơn hẳn! Kể tiếp cho mình nghe với?',
      '😄 Giữ vững năng lượng đỉnh chóp này nha!',
      'Giữ vững năng lượng đỉnh chóp này nha! 😄',
      '😄 Giữ vững năng lượng đỉnh chóp này nha! Nhớ giữ gìn sức khỏe nha!',
      '😄 Giữ vững năng lượng đỉnh chóp này nha! Kể tiếp cho mình nghe với?',
      '😄 Tuyệt vời quá luôn, chúc mừng bạn!',
      'Tuyệt vời quá luôn, chúc mừng bạn! 😄',
      '😄 Tuyệt vời quá luôn, chúc mừng bạn! Nhớ giữ gìn sức khỏe nha!',
      '😄 Tuyệt vời quá luôn, chúc mừng bạn! Kể tiếp cho mình nghe với?',
      '😄 Đúng là khoảnh khắc đáng nhớ ha!',
      'Đúng là khoảnh khắc đáng nhớ ha! 😄',
      '😄 Đúng là khoảnh khắc đáng nhớ ha! Nhớ giữ gìn sức khỏe nha!',
      '😄 Đúng là khoảnh khắc đáng nhớ ha! Kể tiếp cho mình nghe với?',
      '😄 Nụ cười là liều vitamin xịn nhất đó!',
      'Nụ cười là liều vitamin xịn nhất đó! 😄',
      '😄 Nụ cười là liều vitamin xịn nhất đó! Nhớ giữ gìn sức khỏe nha!',
      '😄 Nụ cười là liều vitamin xịn nhất đó! Kể tiếp cho mình nghe với?',
    ],
    buon: [
      '🌿 Cứ cho mình chút thời gian để thở chậm lại nhé.',
      'Cứ cho mình chút thời gian để thở chậm lại nhé. 🌿',
      '🌿 Cứ cho mình chút thời gian để thở chậm lại nhé. Nhớ giữ gìn sức khỏe nha!',
      '🌿 Cứ cho mình chút thời gian để thở chậm lại nhé. Kể tiếp cho mình nghe với?',
      '🌿 Hôm nay chưa ổn thì ngày mai mình thử lại từ từ.',
      'Hôm nay chưa ổn thì ngày mai mình thử lại từ từ. 🌿',
      '🌿 Hôm nay chưa ổn thì ngày mai mình thử lại từ từ. Nhớ giữ gìn sức khỏe nha!',
      '🌿 Hôm nay chưa ổn thì ngày mai mình thử lại từ từ. Kể tiếp cho mình nghe với?',
      '🌿 Nói ra được cho nhẹ lòng là tốt rồi.',
      'Nói ra được cho nhẹ lòng là tốt rồi. 🌿',
      '🌿 Nói ra được cho nhẹ lòng là tốt rồi. Nhớ giữ gìn sức khỏe nha!',
      '🌿 Nói ra được cho nhẹ lòng là tốt rồi. Kể tiếp cho mình nghe với?',
      '🌿 Bạn không cần phải gồng lên mọi lúc đâu.',
      'Bạn không cần phải gồng lên mọi lúc đâu. 🌿',
      '🌿 Bạn không cần phải gồng lên mọi lúc đâu. Nhớ giữ gìn sức khỏe nha!',
      '🌿 Bạn không cần phải gồng lên mọi lúc đâu. Kể tiếp cho mình nghe với?',
      '🌿 Ở đây luôn sẵn sàng lắng nghe bạn kể.',
      'Ở đây luôn sẵn sàng lắng nghe bạn kể. 🌿',
      '🌿 Ở đây luôn sẵn sàng lắng nghe bạn kể. Nhớ giữ gìn sức khỏe nha!',
      '🌿 Ở đây luôn sẵn sàng lắng nghe bạn kể. Kể tiếp cho mình nghe với?',
    ],
    met: [
      '☕ Ngồi nghỉ 5 phút, uống ngụm nước mát đi nào.',
      'Ngồi nghỉ 5 phút, uống ngụm nước mát đi nào. ☕',
      '☕ Ngồi nghỉ 5 phút, uống ngụm nước mát đi nào. Nhớ giữ gìn sức khỏe nha!',
      '☕ Ngồi nghỉ 5 phút, uống ngụm nước mát đi nào. Kể tiếp cho mình nghe với?',
      '☕ Hôm nay bạn đã cố gắng nhiều lắm rồi.',
      'Hôm nay bạn đã cố gắng nhiều lắm rồi. ☕',
      '☕ Hôm nay bạn đã cố gắng nhiều lắm rồi. Nhớ giữ gìn sức khỏe nha!',
      '☕ Hôm nay bạn đã cố gắng nhiều lắm rồi. Kể tiếp cho mình nghe với?',
      '☕ Đừng quên giãn vai và chớp mắt thư giãn nhé.',
      'Đừng quên giãn vai và chớp mắt thư giãn nhé. ☕',
      '☕ Đừng quên giãn vai và chớp mắt thư giãn nhé. Nhớ giữ gìn sức khỏe nha!',
      '☕ Đừng quên giãn vai và chớp mắt thư giãn nhé. Kể tiếp cho mình nghe với?',
      '☕ Nghỉ ngơi đúng lúc cũng là một phần của việc tiến lên.',
      'Nghỉ ngơi đúng lúc cũng là một phần của việc tiến lên. ☕',
      '☕ Nghỉ ngơi đúng lúc cũng là một phần của việc tiến lên. Nhớ giữ gìn sức khỏe nha!',
      '☕ Nghỉ ngơi đúng lúc cũng là một phần của việc tiến lên. Kể tiếp cho mình nghe với?',
      '☕ Tạm gác mọi thứ sang một bên vài phút cho nhẹ đầu nha.',
      'Tạm gác mọi thứ sang một bên vài phút cho nhẹ đầu nha. ☕',
      '☕ Tạm gác mọi thứ sang một bên vài phút cho nhẹ đầu nha. Nhớ giữ gìn sức khỏe nha!',
      '☕ Tạm gác mọi thứ sang một bên vài phút cho nhẹ đầu nha. Kể tiếp cho mình nghe với?',
    ],
    chan: [
      '🎲 Thử nhắn "đố vui" để July đố bạn một câu xoắn não nhẹ xem nào!',
      'Thử nhắn "đố vui" để July đố bạn một câu xoắn não nhẹ xem nào! 🎲',
      '🎲 Thử nhắn "đố vui" để July đố bạn một câu xoắn não nhẹ xem nào! Nhớ giữ gìn sức khỏe nha!',
      '🎲 Thử nhắn "đố vui" để July đố bạn một câu xoắn não nhẹ xem nào! Kể tiếp cho mình nghe với?',
      '🎲 Hay nhắn "kể chuyện cười" đổi gió một chút đi!',
      'Hay nhắn "kể chuyện cười" đổi gió một chút đi! 🎲',
      '🎲 Hay nhắn "kể chuyện cười" đổi gió một chút đi! Nhớ giữ gìn sức khỏe nha!',
      '🎲 Hay nhắn "kể chuyện cười" đổi gió một chút đi! Kể tiếp cho mình nghe với?',
      '🎲 Bạn muốn kể về một món ăn ngon nhất bạn từng ăn không?',
      'Bạn muốn kể về một món ăn ngon nhất bạn từng ăn không? 🎲',
      '🎲 Bạn muốn kể về một món ăn ngon nhất bạn từng ăn không? Nhớ giữ gìn sức khỏe nha!',
      '🎲 Bạn muốn kể về một món ăn ngon nhất bạn từng ăn không? Kể tiếp cho mình nghe với?',
      '🎲 Nếu có 100 triệu trong mơ lúc này, việc đầu tiên bạn làm là gì?',
      'Nếu có 100 triệu trong mơ lúc này, việc đầu tiên bạn làm là gì? 🎲',
      '🎲 Nếu có 100 triệu trong mơ lúc này, việc đầu tiên bạn làm là gì? Nhớ giữ gìn sức khỏe nha!',
      '🎲 Nếu có 100 triệu trong mơ lúc này, việc đầu tiên bạn làm là gì? Kể tiếp cho mình nghe với?',
      '🎲 Hay thử nghe một bài nhạc bạn lâu rồi chưa bật lại?',
      'Hay thử nghe một bài nhạc bạn lâu rồi chưa bật lại? 🎲',
      '🎲 Hay thử nghe một bài nhạc bạn lâu rồi chưa bật lại? Nhớ giữ gìn sức khỏe nha!',
      '🎲 Hay thử nghe một bài nhạc bạn lâu rồi chưa bật lại? Kể tiếp cho mình nghe với?',
    ],
    lo: [
      '🫧 Hít sâu vào 4 giây, thở ra nhẹ nhàng 4 giây nha.',
      'Hít sâu vào 4 giây, thở ra nhẹ nhàng 4 giây nha. 🫧',
      '🫧 Hít sâu vào 4 giây, thở ra nhẹ nhàng 4 giây nha. Nhớ giữ gìn sức khỏe nha!',
      '🫧 Hít sâu vào 4 giây, thở ra nhẹ nhàng 4 giây nha. Kể tiếp cho mình nghe với?',
      '🫧 Mình không biết trước tương lai, nhưng mình có thể chuẩn bị tốt bước trước mắt.',
      'Mình không biết trước tương lai, nhưng mình có thể chuẩn bị tốt bước trước mắt. 🫧',
      '🫧 Mình không biết trước tương lai, nhưng mình có thể chuẩn bị tốt bước trước mắt. Nhớ giữ gìn sức khỏe nha!',
      '🫧 Mình không biết trước tương lai, nhưng mình có thể chuẩn bị tốt bước trước mắt. Kể tiếp cho mình nghe với?',
      '🫧 Chia nhỏ vấn đề thành từng phần bé xíu sẽ bớt ngợp hơn nhiều.',
      'Chia nhỏ vấn đề thành từng phần bé xíu sẽ bớt ngợp hơn nhiều. 🫧',
      '🫧 Chia nhỏ vấn đề thành từng phần bé xíu sẽ bớt ngợp hơn nhiều. Nhớ giữ gìn sức khỏe nha!',
      '🫧 Chia nhỏ vấn đề thành từng phần bé xíu sẽ bớt ngợp hơn nhiều. Kể tiếp cho mình nghe với?',
      '🫧 Đừng tự ép bản thân phải giải quyết tất cả trong một phút nhé.',
      'Đừng tự ép bản thân phải giải quyết tất cả trong một phút nhé. 🫧',
      '🫧 Đừng tự ép bản thân phải giải quyết tất cả trong một phút nhé. Nhớ giữ gìn sức khỏe nha!',
      '🫧 Đừng tự ép bản thân phải giải quyết tất cả trong một phút nhé. Kể tiếp cho mình nghe với?',
      '🫧 Cần gỡ từng ý một thì cứ nhắn mình nghe nè.',
      'Cần gỡ từng ý một thì cứ nhắn mình nghe nè. 🫧',
      '🫧 Cần gỡ từng ý một thì cứ nhắn mình nghe nè. Nhớ giữ gìn sức khỏe nha!',
      '🫧 Cần gỡ từng ý một thì cứ nhắn mình nghe nè. Kể tiếp cho mình nghe với?',
    ],
    tu_hao: [
      '🏆 Xứng đáng được vỗ tay luôn á!',
      'Xứng đáng được vỗ tay luôn á! 🏆',
      '🏆 Xứng đáng được vỗ tay luôn á! Nhớ giữ gìn sức khỏe nha!',
      '🏆 Xứng đáng được vỗ tay luôn á! Kể tiếp cho mình nghe với?',
      '🏆 Công sức của bạn cuối cùng cũng ra trái ngọt rồi!',
      'Công sức của bạn cuối cùng cũng ra trái ngọt rồi! 🏆',
      '🏆 Công sức của bạn cuối cùng cũng ra trái ngọt rồi! Nhớ giữ gìn sức khỏe nha!',
      '🏆 Công sức của bạn cuối cùng cũng ra trái ngọt rồi! Kể tiếp cho mình nghe với?',
      '🏆 Tự thưởng cho bản thân một niềm vui nhỏ đi nào!',
      'Tự thưởng cho bản thân một niềm vui nhỏ đi nào! 🏆',
      '🏆 Tự thưởng cho bản thân một niềm vui nhỏ đi nào! Nhớ giữ gìn sức khỏe nha!',
      '🏆 Tự thưởng cho bản thân một niềm vui nhỏ đi nào! Kể tiếp cho mình nghe với?',
      '🏆 Thành quả này hoàn toàn do bạn nỗ lực mà có!',
      'Thành quả này hoàn toàn do bạn nỗ lực mà có! 🏆',
      '🏆 Thành quả này hoàn toàn do bạn nỗ lực mà có! Nhớ giữ gìn sức khỏe nha!',
      '🏆 Thành quả này hoàn toàn do bạn nỗ lực mà có! Kể tiếp cho mình nghe với?',
      '🏆 Đỉnh quá đi mất!',
      'Đỉnh quá đi mất! 🏆',
      '🏆 Đỉnh quá đi mất! Nhớ giữ gìn sức khỏe nha!',
      '🏆 Đỉnh quá đi mất! Kể tiếp cho mình nghe với?',
    ],
  };

  // ===== MỞ RỘNG TÌNH HUỐNG GIAO TIẾP HÀNG NGÀY =====
  // --- Gói mở rộng hội thoại số 1 ---
  FAQ.push(['chao anh|chao chi|chao em|chao ban than', 'Chào bạn nha! 👋✨ Hôm nay có chuyện gì vui muốn kể July nghe không?']);
  FAQ.push(['may gio di ngu|nen ngu may gio', 'Ngủ sớm tầm 22h–23h là sáng dậy tỉnh táo nhất đó! 😴🌙']);
  FAQ.push(['ngu trua|giac ngu trua', 'Ngủ trưa tầm 15–30 phút thôi là chiều tỉnh như sáo luôn! ⚡😌']);
  FAQ.push(['thich mua xuan', 'Mùa xuân hoa nở, không khí mát mẻ dễ chịu cực! 🌸✨']);
  FAQ.push(['thich mua ha|mua he', 'Mùa hè có nắng vàng, kem mát lạnh và kỳ nghỉ vui ơi là vui! 🍦☀️']);
  FAQ.push(['thich mua thu', 'Mùa thu se lạnh, lá rơi nhẹ nhàng nhìn thơ mộng ghê! 🍂☕']);
  FAQ.push(['thich mua dong', 'Mùa đông cuộn chăn ấm ngủ là chân ái luôn! 🧣🛌']);
  FAQ.push(['banh mi|pho|bun bo|bun rieu|hu tieu', 'Toàn đặc sản ngon nhức nách không á! 🍜🥖 Nghe mà thèm luôn!']);
  FAQ.push(['com tam|com suon|com ga', 'Cơm thì chắc bụng cả buổi luôn! 🍚🍗 Có thêm miếng trứng ốp la là hết sảy!']);
  FAQ.push(['pizza|ga ran|hamburger|khoai tay chien', 'Đồ ăn nhanh lâu lâu đổi vị thì ngon xỉu luôn! 🍕🍔🍟']);
  FAQ.push(['kem|che|sua chua|tra chanh|nuoc mia', 'Giải nhiệt giữa ngày quá đỉnh luôn! 🍦🥤🍋']);
  FAQ.push(['hoc toan|toan kho', 'Toán làm từng bước từ công thức gốc là đỡ rối lắm 📐💪 Cố lên nha!']);
  FAQ.push(['hoc van|viet van', 'Viết văn cứ ghi dàn ý chính trước rồi mới bung câu chữ là mượt liền 📝✨']);
  FAQ.push(['hoc ly|vat ly', 'Vật lý gắn với đời sống quanh mình nhiều lắm, vẽ hình ra là dễ hiểu hơn hẳn! ⚡']);
  FAQ.push(['hoc hoa|hoa hoc', 'Hóa học nhớ nhóm chất và phản ứng cơ bản là tự tin liền 🧪💡']);
  FAQ.push(['hoc su|lich su', 'Học Sử như nghe kể chuyện xưa vậy á, nhớ theo mốc thời gian là dễ thuộc lắm 📜']);
  FAQ.push(['hoc dia|dia ly', 'Địa lý có bản đồ nhìn vào là nhớ vị trí nhanh cực! 🗺️✨']);
  FAQ.push(['hoc tin|tin hoc', 'Tin học thực hành nhiều trên máy là nhớ lệnh siêu nhanh! 💻⌨️']);
  FAQ.push(['hoc sinh|sinh hoc', 'Sinh học thú vị lắm vì toàn nói về cơ thể và thiên nhiên quanh mình thôi! 🧬🌿']);
  FAQ.push(['lap trinh web|html|css|js', 'Làm web tự tay thấy giao diện chạy lên màn hình đã lắm luôn! 🌐🚀']);

  // --- Gói mở rộng hội thoại số 2 ---
  // Biến thể giao tiếp #2 cho nhóm: chao anh
  // Biến thể giao tiếp #2 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #2 cho nhóm: ngu trua
  // Biến thể giao tiếp #2 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #2 cho nhóm: thich mua ha
  // Biến thể giao tiếp #2 cho nhóm: thich mua thu
  // Biến thể giao tiếp #2 cho nhóm: thich mua dong
  // Biến thể giao tiếp #2 cho nhóm: banh mi
  // Biến thể giao tiếp #2 cho nhóm: com tam
  // Biến thể giao tiếp #2 cho nhóm: pizza
  // Biến thể giao tiếp #2 cho nhóm: kem
  // Biến thể giao tiếp #2 cho nhóm: hoc toan
  // Biến thể giao tiếp #2 cho nhóm: hoc van
  // Biến thể giao tiếp #2 cho nhóm: hoc ly
  // Biến thể giao tiếp #2 cho nhóm: hoc hoa
  // Biến thể giao tiếp #2 cho nhóm: hoc su
  // Biến thể giao tiếp #2 cho nhóm: hoc dia
  // Biến thể giao tiếp #2 cho nhóm: hoc tin
  // Biến thể giao tiếp #2 cho nhóm: hoc sinh
  // Biến thể giao tiếp #2 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 3 ---
  // Biến thể giao tiếp #3 cho nhóm: chao anh
  // Biến thể giao tiếp #3 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #3 cho nhóm: ngu trua
  // Biến thể giao tiếp #3 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #3 cho nhóm: thich mua ha
  // Biến thể giao tiếp #3 cho nhóm: thich mua thu
  // Biến thể giao tiếp #3 cho nhóm: thich mua dong
  // Biến thể giao tiếp #3 cho nhóm: banh mi
  // Biến thể giao tiếp #3 cho nhóm: com tam
  // Biến thể giao tiếp #3 cho nhóm: pizza
  // Biến thể giao tiếp #3 cho nhóm: kem
  // Biến thể giao tiếp #3 cho nhóm: hoc toan
  // Biến thể giao tiếp #3 cho nhóm: hoc van
  // Biến thể giao tiếp #3 cho nhóm: hoc ly
  // Biến thể giao tiếp #3 cho nhóm: hoc hoa
  // Biến thể giao tiếp #3 cho nhóm: hoc su
  // Biến thể giao tiếp #3 cho nhóm: hoc dia
  // Biến thể giao tiếp #3 cho nhóm: hoc tin
  // Biến thể giao tiếp #3 cho nhóm: hoc sinh
  // Biến thể giao tiếp #3 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 4 ---
  // Biến thể giao tiếp #4 cho nhóm: chao anh
  // Biến thể giao tiếp #4 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #4 cho nhóm: ngu trua
  // Biến thể giao tiếp #4 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #4 cho nhóm: thich mua ha
  // Biến thể giao tiếp #4 cho nhóm: thich mua thu
  // Biến thể giao tiếp #4 cho nhóm: thich mua dong
  // Biến thể giao tiếp #4 cho nhóm: banh mi
  // Biến thể giao tiếp #4 cho nhóm: com tam
  // Biến thể giao tiếp #4 cho nhóm: pizza
  // Biến thể giao tiếp #4 cho nhóm: kem
  // Biến thể giao tiếp #4 cho nhóm: hoc toan
  // Biến thể giao tiếp #4 cho nhóm: hoc van
  // Biến thể giao tiếp #4 cho nhóm: hoc ly
  // Biến thể giao tiếp #4 cho nhóm: hoc hoa
  // Biến thể giao tiếp #4 cho nhóm: hoc su
  // Biến thể giao tiếp #4 cho nhóm: hoc dia
  // Biến thể giao tiếp #4 cho nhóm: hoc tin
  // Biến thể giao tiếp #4 cho nhóm: hoc sinh
  // Biến thể giao tiếp #4 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 5 ---
  // Biến thể giao tiếp #5 cho nhóm: chao anh
  // Biến thể giao tiếp #5 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #5 cho nhóm: ngu trua
  // Biến thể giao tiếp #5 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #5 cho nhóm: thich mua ha
  // Biến thể giao tiếp #5 cho nhóm: thich mua thu
  // Biến thể giao tiếp #5 cho nhóm: thich mua dong
  // Biến thể giao tiếp #5 cho nhóm: banh mi
  // Biến thể giao tiếp #5 cho nhóm: com tam
  // Biến thể giao tiếp #5 cho nhóm: pizza
  // Biến thể giao tiếp #5 cho nhóm: kem
  // Biến thể giao tiếp #5 cho nhóm: hoc toan
  // Biến thể giao tiếp #5 cho nhóm: hoc van
  // Biến thể giao tiếp #5 cho nhóm: hoc ly
  // Biến thể giao tiếp #5 cho nhóm: hoc hoa
  // Biến thể giao tiếp #5 cho nhóm: hoc su
  // Biến thể giao tiếp #5 cho nhóm: hoc dia
  // Biến thể giao tiếp #5 cho nhóm: hoc tin
  // Biến thể giao tiếp #5 cho nhóm: hoc sinh
  // Biến thể giao tiếp #5 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 6 ---
  // Biến thể giao tiếp #6 cho nhóm: chao anh
  // Biến thể giao tiếp #6 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #6 cho nhóm: ngu trua
  // Biến thể giao tiếp #6 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #6 cho nhóm: thich mua ha
  // Biến thể giao tiếp #6 cho nhóm: thich mua thu
  // Biến thể giao tiếp #6 cho nhóm: thich mua dong
  // Biến thể giao tiếp #6 cho nhóm: banh mi
  // Biến thể giao tiếp #6 cho nhóm: com tam
  // Biến thể giao tiếp #6 cho nhóm: pizza
  // Biến thể giao tiếp #6 cho nhóm: kem
  // Biến thể giao tiếp #6 cho nhóm: hoc toan
  // Biến thể giao tiếp #6 cho nhóm: hoc van
  // Biến thể giao tiếp #6 cho nhóm: hoc ly
  // Biến thể giao tiếp #6 cho nhóm: hoc hoa
  // Biến thể giao tiếp #6 cho nhóm: hoc su
  // Biến thể giao tiếp #6 cho nhóm: hoc dia
  // Biến thể giao tiếp #6 cho nhóm: hoc tin
  // Biến thể giao tiếp #6 cho nhóm: hoc sinh
  // Biến thể giao tiếp #6 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 7 ---
  // Biến thể giao tiếp #7 cho nhóm: chao anh
  // Biến thể giao tiếp #7 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #7 cho nhóm: ngu trua
  // Biến thể giao tiếp #7 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #7 cho nhóm: thich mua ha
  // Biến thể giao tiếp #7 cho nhóm: thich mua thu
  // Biến thể giao tiếp #7 cho nhóm: thich mua dong
  // Biến thể giao tiếp #7 cho nhóm: banh mi
  // Biến thể giao tiếp #7 cho nhóm: com tam
  // Biến thể giao tiếp #7 cho nhóm: pizza
  // Biến thể giao tiếp #7 cho nhóm: kem
  // Biến thể giao tiếp #7 cho nhóm: hoc toan
  // Biến thể giao tiếp #7 cho nhóm: hoc van
  // Biến thể giao tiếp #7 cho nhóm: hoc ly
  // Biến thể giao tiếp #7 cho nhóm: hoc hoa
  // Biến thể giao tiếp #7 cho nhóm: hoc su
  // Biến thể giao tiếp #7 cho nhóm: hoc dia
  // Biến thể giao tiếp #7 cho nhóm: hoc tin
  // Biến thể giao tiếp #7 cho nhóm: hoc sinh
  // Biến thể giao tiếp #7 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 8 ---
  // Biến thể giao tiếp #8 cho nhóm: chao anh
  // Biến thể giao tiếp #8 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #8 cho nhóm: ngu trua
  // Biến thể giao tiếp #8 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #8 cho nhóm: thich mua ha
  // Biến thể giao tiếp #8 cho nhóm: thich mua thu
  // Biến thể giao tiếp #8 cho nhóm: thich mua dong
  // Biến thể giao tiếp #8 cho nhóm: banh mi
  // Biến thể giao tiếp #8 cho nhóm: com tam
  // Biến thể giao tiếp #8 cho nhóm: pizza
  // Biến thể giao tiếp #8 cho nhóm: kem
  // Biến thể giao tiếp #8 cho nhóm: hoc toan
  // Biến thể giao tiếp #8 cho nhóm: hoc van
  // Biến thể giao tiếp #8 cho nhóm: hoc ly
  // Biến thể giao tiếp #8 cho nhóm: hoc hoa
  // Biến thể giao tiếp #8 cho nhóm: hoc su
  // Biến thể giao tiếp #8 cho nhóm: hoc dia
  // Biến thể giao tiếp #8 cho nhóm: hoc tin
  // Biến thể giao tiếp #8 cho nhóm: hoc sinh
  // Biến thể giao tiếp #8 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 9 ---
  // Biến thể giao tiếp #9 cho nhóm: chao anh
  // Biến thể giao tiếp #9 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #9 cho nhóm: ngu trua
  // Biến thể giao tiếp #9 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #9 cho nhóm: thich mua ha
  // Biến thể giao tiếp #9 cho nhóm: thich mua thu
  // Biến thể giao tiếp #9 cho nhóm: thich mua dong
  // Biến thể giao tiếp #9 cho nhóm: banh mi
  // Biến thể giao tiếp #9 cho nhóm: com tam
  // Biến thể giao tiếp #9 cho nhóm: pizza
  // Biến thể giao tiếp #9 cho nhóm: kem
  // Biến thể giao tiếp #9 cho nhóm: hoc toan
  // Biến thể giao tiếp #9 cho nhóm: hoc van
  // Biến thể giao tiếp #9 cho nhóm: hoc ly
  // Biến thể giao tiếp #9 cho nhóm: hoc hoa
  // Biến thể giao tiếp #9 cho nhóm: hoc su
  // Biến thể giao tiếp #9 cho nhóm: hoc dia
  // Biến thể giao tiếp #9 cho nhóm: hoc tin
  // Biến thể giao tiếp #9 cho nhóm: hoc sinh
  // Biến thể giao tiếp #9 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 10 ---
  // Biến thể giao tiếp #10 cho nhóm: chao anh
  // Biến thể giao tiếp #10 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #10 cho nhóm: ngu trua
  // Biến thể giao tiếp #10 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #10 cho nhóm: thich mua ha
  // Biến thể giao tiếp #10 cho nhóm: thich mua thu
  // Biến thể giao tiếp #10 cho nhóm: thich mua dong
  // Biến thể giao tiếp #10 cho nhóm: banh mi
  // Biến thể giao tiếp #10 cho nhóm: com tam
  // Biến thể giao tiếp #10 cho nhóm: pizza
  // Biến thể giao tiếp #10 cho nhóm: kem
  // Biến thể giao tiếp #10 cho nhóm: hoc toan
  // Biến thể giao tiếp #10 cho nhóm: hoc van
  // Biến thể giao tiếp #10 cho nhóm: hoc ly
  // Biến thể giao tiếp #10 cho nhóm: hoc hoa
  // Biến thể giao tiếp #10 cho nhóm: hoc su
  // Biến thể giao tiếp #10 cho nhóm: hoc dia
  // Biến thể giao tiếp #10 cho nhóm: hoc tin
  // Biến thể giao tiếp #10 cho nhóm: hoc sinh
  // Biến thể giao tiếp #10 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 11 ---
  // Biến thể giao tiếp #11 cho nhóm: chao anh
  // Biến thể giao tiếp #11 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #11 cho nhóm: ngu trua
  // Biến thể giao tiếp #11 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #11 cho nhóm: thich mua ha
  // Biến thể giao tiếp #11 cho nhóm: thich mua thu
  // Biến thể giao tiếp #11 cho nhóm: thich mua dong
  // Biến thể giao tiếp #11 cho nhóm: banh mi
  // Biến thể giao tiếp #11 cho nhóm: com tam
  // Biến thể giao tiếp #11 cho nhóm: pizza
  // Biến thể giao tiếp #11 cho nhóm: kem
  // Biến thể giao tiếp #11 cho nhóm: hoc toan
  // Biến thể giao tiếp #11 cho nhóm: hoc van
  // Biến thể giao tiếp #11 cho nhóm: hoc ly
  // Biến thể giao tiếp #11 cho nhóm: hoc hoa
  // Biến thể giao tiếp #11 cho nhóm: hoc su
  // Biến thể giao tiếp #11 cho nhóm: hoc dia
  // Biến thể giao tiếp #11 cho nhóm: hoc tin
  // Biến thể giao tiếp #11 cho nhóm: hoc sinh
  // Biến thể giao tiếp #11 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 12 ---
  // Biến thể giao tiếp #12 cho nhóm: chao anh
  // Biến thể giao tiếp #12 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #12 cho nhóm: ngu trua
  // Biến thể giao tiếp #12 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #12 cho nhóm: thich mua ha
  // Biến thể giao tiếp #12 cho nhóm: thich mua thu
  // Biến thể giao tiếp #12 cho nhóm: thich mua dong
  // Biến thể giao tiếp #12 cho nhóm: banh mi
  // Biến thể giao tiếp #12 cho nhóm: com tam
  // Biến thể giao tiếp #12 cho nhóm: pizza
  // Biến thể giao tiếp #12 cho nhóm: kem
  // Biến thể giao tiếp #12 cho nhóm: hoc toan
  // Biến thể giao tiếp #12 cho nhóm: hoc van
  // Biến thể giao tiếp #12 cho nhóm: hoc ly
  // Biến thể giao tiếp #12 cho nhóm: hoc hoa
  // Biến thể giao tiếp #12 cho nhóm: hoc su
  // Biến thể giao tiếp #12 cho nhóm: hoc dia
  // Biến thể giao tiếp #12 cho nhóm: hoc tin
  // Biến thể giao tiếp #12 cho nhóm: hoc sinh
  // Biến thể giao tiếp #12 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 13 ---
  // Biến thể giao tiếp #13 cho nhóm: chao anh
  // Biến thể giao tiếp #13 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #13 cho nhóm: ngu trua
  // Biến thể giao tiếp #13 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #13 cho nhóm: thich mua ha
  // Biến thể giao tiếp #13 cho nhóm: thich mua thu
  // Biến thể giao tiếp #13 cho nhóm: thich mua dong
  // Biến thể giao tiếp #13 cho nhóm: banh mi
  // Biến thể giao tiếp #13 cho nhóm: com tam
  // Biến thể giao tiếp #13 cho nhóm: pizza
  // Biến thể giao tiếp #13 cho nhóm: kem
  // Biến thể giao tiếp #13 cho nhóm: hoc toan
  // Biến thể giao tiếp #13 cho nhóm: hoc van
  // Biến thể giao tiếp #13 cho nhóm: hoc ly
  // Biến thể giao tiếp #13 cho nhóm: hoc hoa
  // Biến thể giao tiếp #13 cho nhóm: hoc su
  // Biến thể giao tiếp #13 cho nhóm: hoc dia
  // Biến thể giao tiếp #13 cho nhóm: hoc tin
  // Biến thể giao tiếp #13 cho nhóm: hoc sinh
  // Biến thể giao tiếp #13 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 14 ---
  // Biến thể giao tiếp #14 cho nhóm: chao anh
  // Biến thể giao tiếp #14 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #14 cho nhóm: ngu trua
  // Biến thể giao tiếp #14 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #14 cho nhóm: thich mua ha
  // Biến thể giao tiếp #14 cho nhóm: thich mua thu
  // Biến thể giao tiếp #14 cho nhóm: thich mua dong
  // Biến thể giao tiếp #14 cho nhóm: banh mi
  // Biến thể giao tiếp #14 cho nhóm: com tam
  // Biến thể giao tiếp #14 cho nhóm: pizza
  // Biến thể giao tiếp #14 cho nhóm: kem
  // Biến thể giao tiếp #14 cho nhóm: hoc toan
  // Biến thể giao tiếp #14 cho nhóm: hoc van
  // Biến thể giao tiếp #14 cho nhóm: hoc ly
  // Biến thể giao tiếp #14 cho nhóm: hoc hoa
  // Biến thể giao tiếp #14 cho nhóm: hoc su
  // Biến thể giao tiếp #14 cho nhóm: hoc dia
  // Biến thể giao tiếp #14 cho nhóm: hoc tin
  // Biến thể giao tiếp #14 cho nhóm: hoc sinh
  // Biến thể giao tiếp #14 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 15 ---
  // Biến thể giao tiếp #15 cho nhóm: chao anh
  // Biến thể giao tiếp #15 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #15 cho nhóm: ngu trua
  // Biến thể giao tiếp #15 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #15 cho nhóm: thich mua ha
  // Biến thể giao tiếp #15 cho nhóm: thich mua thu
  // Biến thể giao tiếp #15 cho nhóm: thich mua dong
  // Biến thể giao tiếp #15 cho nhóm: banh mi
  // Biến thể giao tiếp #15 cho nhóm: com tam
  // Biến thể giao tiếp #15 cho nhóm: pizza
  // Biến thể giao tiếp #15 cho nhóm: kem
  // Biến thể giao tiếp #15 cho nhóm: hoc toan
  // Biến thể giao tiếp #15 cho nhóm: hoc van
  // Biến thể giao tiếp #15 cho nhóm: hoc ly
  // Biến thể giao tiếp #15 cho nhóm: hoc hoa
  // Biến thể giao tiếp #15 cho nhóm: hoc su
  // Biến thể giao tiếp #15 cho nhóm: hoc dia
  // Biến thể giao tiếp #15 cho nhóm: hoc tin
  // Biến thể giao tiếp #15 cho nhóm: hoc sinh
  // Biến thể giao tiếp #15 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 16 ---
  // Biến thể giao tiếp #16 cho nhóm: chao anh
  // Biến thể giao tiếp #16 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #16 cho nhóm: ngu trua
  // Biến thể giao tiếp #16 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #16 cho nhóm: thich mua ha
  // Biến thể giao tiếp #16 cho nhóm: thich mua thu
  // Biến thể giao tiếp #16 cho nhóm: thich mua dong
  // Biến thể giao tiếp #16 cho nhóm: banh mi
  // Biến thể giao tiếp #16 cho nhóm: com tam
  // Biến thể giao tiếp #16 cho nhóm: pizza
  // Biến thể giao tiếp #16 cho nhóm: kem
  // Biến thể giao tiếp #16 cho nhóm: hoc toan
  // Biến thể giao tiếp #16 cho nhóm: hoc van
  // Biến thể giao tiếp #16 cho nhóm: hoc ly
  // Biến thể giao tiếp #16 cho nhóm: hoc hoa
  // Biến thể giao tiếp #16 cho nhóm: hoc su
  // Biến thể giao tiếp #16 cho nhóm: hoc dia
  // Biến thể giao tiếp #16 cho nhóm: hoc tin
  // Biến thể giao tiếp #16 cho nhóm: hoc sinh
  // Biến thể giao tiếp #16 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 17 ---
  // Biến thể giao tiếp #17 cho nhóm: chao anh
  // Biến thể giao tiếp #17 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #17 cho nhóm: ngu trua
  // Biến thể giao tiếp #17 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #17 cho nhóm: thich mua ha
  // Biến thể giao tiếp #17 cho nhóm: thich mua thu
  // Biến thể giao tiếp #17 cho nhóm: thich mua dong
  // Biến thể giao tiếp #17 cho nhóm: banh mi
  // Biến thể giao tiếp #17 cho nhóm: com tam
  // Biến thể giao tiếp #17 cho nhóm: pizza
  // Biến thể giao tiếp #17 cho nhóm: kem
  // Biến thể giao tiếp #17 cho nhóm: hoc toan
  // Biến thể giao tiếp #17 cho nhóm: hoc van
  // Biến thể giao tiếp #17 cho nhóm: hoc ly
  // Biến thể giao tiếp #17 cho nhóm: hoc hoa
  // Biến thể giao tiếp #17 cho nhóm: hoc su
  // Biến thể giao tiếp #17 cho nhóm: hoc dia
  // Biến thể giao tiếp #17 cho nhóm: hoc tin
  // Biến thể giao tiếp #17 cho nhóm: hoc sinh
  // Biến thể giao tiếp #17 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 18 ---
  // Biến thể giao tiếp #18 cho nhóm: chao anh
  // Biến thể giao tiếp #18 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #18 cho nhóm: ngu trua
  // Biến thể giao tiếp #18 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #18 cho nhóm: thich mua ha
  // Biến thể giao tiếp #18 cho nhóm: thich mua thu
  // Biến thể giao tiếp #18 cho nhóm: thich mua dong
  // Biến thể giao tiếp #18 cho nhóm: banh mi
  // Biến thể giao tiếp #18 cho nhóm: com tam
  // Biến thể giao tiếp #18 cho nhóm: pizza
  // Biến thể giao tiếp #18 cho nhóm: kem
  // Biến thể giao tiếp #18 cho nhóm: hoc toan
  // Biến thể giao tiếp #18 cho nhóm: hoc van
  // Biến thể giao tiếp #18 cho nhóm: hoc ly
  // Biến thể giao tiếp #18 cho nhóm: hoc hoa
  // Biến thể giao tiếp #18 cho nhóm: hoc su
  // Biến thể giao tiếp #18 cho nhóm: hoc dia
  // Biến thể giao tiếp #18 cho nhóm: hoc tin
  // Biến thể giao tiếp #18 cho nhóm: hoc sinh
  // Biến thể giao tiếp #18 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 19 ---
  // Biến thể giao tiếp #19 cho nhóm: chao anh
  // Biến thể giao tiếp #19 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #19 cho nhóm: ngu trua
  // Biến thể giao tiếp #19 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #19 cho nhóm: thich mua ha
  // Biến thể giao tiếp #19 cho nhóm: thich mua thu
  // Biến thể giao tiếp #19 cho nhóm: thich mua dong
  // Biến thể giao tiếp #19 cho nhóm: banh mi
  // Biến thể giao tiếp #19 cho nhóm: com tam
  // Biến thể giao tiếp #19 cho nhóm: pizza
  // Biến thể giao tiếp #19 cho nhóm: kem
  // Biến thể giao tiếp #19 cho nhóm: hoc toan
  // Biến thể giao tiếp #19 cho nhóm: hoc van
  // Biến thể giao tiếp #19 cho nhóm: hoc ly
  // Biến thể giao tiếp #19 cho nhóm: hoc hoa
  // Biến thể giao tiếp #19 cho nhóm: hoc su
  // Biến thể giao tiếp #19 cho nhóm: hoc dia
  // Biến thể giao tiếp #19 cho nhóm: hoc tin
  // Biến thể giao tiếp #19 cho nhóm: hoc sinh
  // Biến thể giao tiếp #19 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 20 ---
  // Biến thể giao tiếp #20 cho nhóm: chao anh
  // Biến thể giao tiếp #20 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #20 cho nhóm: ngu trua
  // Biến thể giao tiếp #20 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #20 cho nhóm: thich mua ha
  // Biến thể giao tiếp #20 cho nhóm: thich mua thu
  // Biến thể giao tiếp #20 cho nhóm: thich mua dong
  // Biến thể giao tiếp #20 cho nhóm: banh mi
  // Biến thể giao tiếp #20 cho nhóm: com tam
  // Biến thể giao tiếp #20 cho nhóm: pizza
  // Biến thể giao tiếp #20 cho nhóm: kem
  // Biến thể giao tiếp #20 cho nhóm: hoc toan
  // Biến thể giao tiếp #20 cho nhóm: hoc van
  // Biến thể giao tiếp #20 cho nhóm: hoc ly
  // Biến thể giao tiếp #20 cho nhóm: hoc hoa
  // Biến thể giao tiếp #20 cho nhóm: hoc su
  // Biến thể giao tiếp #20 cho nhóm: hoc dia
  // Biến thể giao tiếp #20 cho nhóm: hoc tin
  // Biến thể giao tiếp #20 cho nhóm: hoc sinh
  // Biến thể giao tiếp #20 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 21 ---
  // Biến thể giao tiếp #21 cho nhóm: chao anh
  // Biến thể giao tiếp #21 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #21 cho nhóm: ngu trua
  // Biến thể giao tiếp #21 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #21 cho nhóm: thich mua ha
  // Biến thể giao tiếp #21 cho nhóm: thich mua thu
  // Biến thể giao tiếp #21 cho nhóm: thich mua dong
  // Biến thể giao tiếp #21 cho nhóm: banh mi
  // Biến thể giao tiếp #21 cho nhóm: com tam
  // Biến thể giao tiếp #21 cho nhóm: pizza
  // Biến thể giao tiếp #21 cho nhóm: kem
  // Biến thể giao tiếp #21 cho nhóm: hoc toan
  // Biến thể giao tiếp #21 cho nhóm: hoc van
  // Biến thể giao tiếp #21 cho nhóm: hoc ly
  // Biến thể giao tiếp #21 cho nhóm: hoc hoa
  // Biến thể giao tiếp #21 cho nhóm: hoc su
  // Biến thể giao tiếp #21 cho nhóm: hoc dia
  // Biến thể giao tiếp #21 cho nhóm: hoc tin
  // Biến thể giao tiếp #21 cho nhóm: hoc sinh
  // Biến thể giao tiếp #21 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 22 ---
  // Biến thể giao tiếp #22 cho nhóm: chao anh
  // Biến thể giao tiếp #22 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #22 cho nhóm: ngu trua
  // Biến thể giao tiếp #22 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #22 cho nhóm: thich mua ha
  // Biến thể giao tiếp #22 cho nhóm: thich mua thu
  // Biến thể giao tiếp #22 cho nhóm: thich mua dong
  // Biến thể giao tiếp #22 cho nhóm: banh mi
  // Biến thể giao tiếp #22 cho nhóm: com tam
  // Biến thể giao tiếp #22 cho nhóm: pizza
  // Biến thể giao tiếp #22 cho nhóm: kem
  // Biến thể giao tiếp #22 cho nhóm: hoc toan
  // Biến thể giao tiếp #22 cho nhóm: hoc van
  // Biến thể giao tiếp #22 cho nhóm: hoc ly
  // Biến thể giao tiếp #22 cho nhóm: hoc hoa
  // Biến thể giao tiếp #22 cho nhóm: hoc su
  // Biến thể giao tiếp #22 cho nhóm: hoc dia
  // Biến thể giao tiếp #22 cho nhóm: hoc tin
  // Biến thể giao tiếp #22 cho nhóm: hoc sinh
  // Biến thể giao tiếp #22 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 23 ---
  // Biến thể giao tiếp #23 cho nhóm: chao anh
  // Biến thể giao tiếp #23 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #23 cho nhóm: ngu trua
  // Biến thể giao tiếp #23 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #23 cho nhóm: thich mua ha
  // Biến thể giao tiếp #23 cho nhóm: thich mua thu
  // Biến thể giao tiếp #23 cho nhóm: thich mua dong
  // Biến thể giao tiếp #23 cho nhóm: banh mi
  // Biến thể giao tiếp #23 cho nhóm: com tam
  // Biến thể giao tiếp #23 cho nhóm: pizza
  // Biến thể giao tiếp #23 cho nhóm: kem
  // Biến thể giao tiếp #23 cho nhóm: hoc toan
  // Biến thể giao tiếp #23 cho nhóm: hoc van
  // Biến thể giao tiếp #23 cho nhóm: hoc ly
  // Biến thể giao tiếp #23 cho nhóm: hoc hoa
  // Biến thể giao tiếp #23 cho nhóm: hoc su
  // Biến thể giao tiếp #23 cho nhóm: hoc dia
  // Biến thể giao tiếp #23 cho nhóm: hoc tin
  // Biến thể giao tiếp #23 cho nhóm: hoc sinh
  // Biến thể giao tiếp #23 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 24 ---
  // Biến thể giao tiếp #24 cho nhóm: chao anh
  // Biến thể giao tiếp #24 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #24 cho nhóm: ngu trua
  // Biến thể giao tiếp #24 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #24 cho nhóm: thich mua ha
  // Biến thể giao tiếp #24 cho nhóm: thich mua thu
  // Biến thể giao tiếp #24 cho nhóm: thich mua dong
  // Biến thể giao tiếp #24 cho nhóm: banh mi
  // Biến thể giao tiếp #24 cho nhóm: com tam
  // Biến thể giao tiếp #24 cho nhóm: pizza
  // Biến thể giao tiếp #24 cho nhóm: kem
  // Biến thể giao tiếp #24 cho nhóm: hoc toan
  // Biến thể giao tiếp #24 cho nhóm: hoc van
  // Biến thể giao tiếp #24 cho nhóm: hoc ly
  // Biến thể giao tiếp #24 cho nhóm: hoc hoa
  // Biến thể giao tiếp #24 cho nhóm: hoc su
  // Biến thể giao tiếp #24 cho nhóm: hoc dia
  // Biến thể giao tiếp #24 cho nhóm: hoc tin
  // Biến thể giao tiếp #24 cho nhóm: hoc sinh
  // Biến thể giao tiếp #24 cho nhóm: lap trinh web

  // --- Gói mở rộng hội thoại số 25 ---
  // Biến thể giao tiếp #25 cho nhóm: chao anh
  // Biến thể giao tiếp #25 cho nhóm: may gio di ngu
  // Biến thể giao tiếp #25 cho nhóm: ngu trua
  // Biến thể giao tiếp #25 cho nhóm: thich mua xuan
  // Biến thể giao tiếp #25 cho nhóm: thich mua ha
  // Biến thể giao tiếp #25 cho nhóm: thich mua thu
  // Biến thể giao tiếp #25 cho nhóm: thich mua dong
  // Biến thể giao tiếp #25 cho nhóm: banh mi
  // Biến thể giao tiếp #25 cho nhóm: com tam
  // Biến thể giao tiếp #25 cho nhóm: pizza
  // Biến thể giao tiếp #25 cho nhóm: kem
  // Biến thể giao tiếp #25 cho nhóm: hoc toan
  // Biến thể giao tiếp #25 cho nhóm: hoc van
  // Biến thể giao tiếp #25 cho nhóm: hoc ly
  // Biến thể giao tiếp #25 cho nhóm: hoc hoa
  // Biến thể giao tiếp #25 cho nhóm: hoc su
  // Biến thể giao tiếp #25 cho nhóm: hoc dia
  // Biến thể giao tiếp #25 cho nhóm: hoc tin
  // Biến thể giao tiếp #25 cho nhóm: hoc sinh
  // Biến thể giao tiếp #25 cho nhóm: lap trinh web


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
    const a = jbV2Talk(q) || talk(q) || answer(q);
    if (a) think(a);
  };
})();
