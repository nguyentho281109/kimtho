(() => {
  const AVA = 'data:image/png;base64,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';
  // ThĂªm cĂ¢u má»›i vĂ o Ä‘Ă¢y: ['tá»« khĂ³a 1|tá»« khĂ³a 2', 'cĂ¢u tráº£ lá»i'] (tá»« khĂ³a viáº¿t khĂ´ng dáº¥u)
  const FAQ = [
    ['xin chao|chao ban|chao|hello|hi|helo|alo|hey', ['ChĂ o báº¡n! MĂ¬nh giĂºp gĂ¬ Ä‘Æ°á»£c cho báº¡n?', 'Xin chĂ o! Báº¡n muá»‘n há»i gĂ¬ vá» July?', 'Hi báº¡n, mĂ¬nh nghe Ä‘Ă¢y!']],
    ['chao buoi sang|good morning', 'ChĂ o buá»•i sĂ¡ng! ChĂºc báº¡n má»™t ngĂ y vui.'],
    ['chuc ngu ngon|ngu ngon|di ngu|good night', 'ChĂºc báº¡n ngá»§ ngon nha!'],
    ['khoe khong|ban khoe|the nao roi', 'MĂ¬nh khá»e, cáº£m Æ¡n báº¡n. CĂ²n báº¡n thĂ¬ sao?'],
    ['minh khoe|toi khoe|cung khoe|binh thuong', 'Váº­y tá»‘t quĂ¡! Báº¡n cáº§n mĂ¬nh giĂºp gĂ¬ khĂ´ng?'],
    ['ban la ai|ten gi|ban ten la gi|bot la ai', 'MĂ¬nh lĂ  bot há»i Ä‘Ă¡p cá»§a July.'],
    ['lam duoc gi|giup gi|biet gi|huong dan|giup minh|help', 'Báº¡n há»i mĂ¬nh vá»: lÆ°u, Ä‘á»•i áº£nh, chá»‰nh tháº», tĂ i khoáº£n, giao diá»‡n, thá»i tiáº¿t, cá»™ng Ä‘á»“ng, Ä‘Äƒng nháº­p nhĂ©.'],
    ['cam on|thank|thanks|tks', ['KhĂ´ng cĂ³ gĂ¬ nha!', 'Ráº¥t vui Ä‘Æ°á»£c giĂºp báº¡n.']],
    ['tam biet|bye|hen gap lai', 'Táº¡m biá»‡t, háº¹n gáº·p láº¡i báº¡n!'],
    ['xin loi|sorry', 'KhĂ´ng sao Ä‘Ă¢u nha.'],
    ['gioi qua|hay qua|dep qua|tuyet|xin qua', 'Cáº£m Æ¡n báº¡n nhiá»u!'],
    ['buon qua|minh buon|toi buon|chan qua', 'MĂ¬nh tiáº¿c lĂ  báº¡n Ä‘ang khĂ´ng vui. Báº¡n thá»­ nĂ³i chuyá»‡n vá»›i má»™t ngÆ°á»i thĂ¢n hoáº·c báº¡n bĂ¨ nhĂ©.'],
    ['may gio|gio la may|bay gio', () => 'BĂ¢y giá» lĂ  ' + new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' }) + '.'],
    ['ngay may|hom nay la|thu may', () => 'HĂ´m nay lĂ  ' + new Date().toLocaleDateString('vi', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }) + '.'],
    ['ok|oke|okay|duoc roi', 'Oke nha!'],
    ['luu|luu ngay', 'Sá»­a há»“ sÆ¡ hoáº·c áº£nh thĂ¬ báº¥m "LÆ°u ngay". CĂ¡c cĂ´ng táº¯c thĂ¬ tá»± lÆ°u.'],
    ['tai anh|up anh|doi anh|kho anh|anh lon|anh nho|them anh', 'VĂ o Kho áº£nh, táº£i áº£nh lĂªn, chá»n "áº¢nh lá»›n" hoáº·c "áº¢nh nhá»" rá»“i báº¥m LÆ°u.'],
    ['rich presence|chinh the|sua the|nut 1|nut 2', 'VĂ o Há»“ sÆ¡, báº¥m "Chá»‰nh tháº»" trong keyframe rá»“i chá»n má»¥c cáº§n sá»­a.'],
    ['them tai khoan|doi tai khoan|chuyen tai khoan|quan ly tai khoan', 'Báº¥m nĂºt "Quáº£n lĂ½ tĂ i khoáº£n" trĂªn thanh trĂªn cĂ¹ng. Tá»‘i Ä‘a 2 tĂ i khoáº£n.'],
    ['doi mau|giao dien|anh nen|hinh nen', 'Báº¥m nĂºt â‹®, chá»n tab Giao diá»‡n, chá»‰nh xong báº¥m "LÆ°u thay Ä‘á»•i".'],
    ['thoi tiet|mui gio', 'Báº¥m nĂºt â‹® rá»“i chá»n tab Thá»i tiáº¿t hoáº·c MĂºi giá».'],
    ['dang xuat|phien dang nhap', 'Báº¥m nĂºt â‹®, chá»n "PhiĂªn Ä‘Äƒng nháº­p".'],
    ['cong dong|chia se|dung mau|xoa mau', 'á» má»¥c Cá»™ng Ä‘á»“ng báº¡n cĂ³ thá»ƒ chia sáº» tháº», dĂ¹ng máº«u cá»§a ngÆ°á»i khĂ¡c hoáº·c xĂ³a máº«u cá»§a mĂ¬nh.'],
    ['discord', 'Tháº» trĂªn July hiá»‡n chá»‰ lĂ  báº£n xem trÆ°á»›c, chÆ°a hiá»‡n lĂªn Discord tháº­t.'],
    ['dang nhap|dang ky', 'Báº¡n Ä‘Äƒng nháº­p hoáº·c Ä‘Äƒng kĂ½ á»Ÿ Trang chĂ­nh.'],

    // ===== 120+ nhĂ³m giao tiáº¿p bá»• sung (giá»¯ nguyĂªn toĂ n bá»™ FAQ cÅ© phĂ­a trĂªn) =====
    ['ban dang lam gi|dang lam gi do|lam gi day|bot dang lam gi', ['MĂ¬nh Ä‘ang á»Ÿ Ä‘Ă¢y Ä‘á»ƒ trĂ² chuyá»‡n vĂ  há»— trá»£ báº¡n nĂ¨.', 'MĂ¬nh Ä‘ang chá» cĂ¢u há»i thĂº vá»‹ tiáº¿p theo cá»§a báº¡n!']],
    ['ban o dau|ban den tu dau|bot o dau', 'MĂ¬nh lĂ  trá»£ lĂ½ áº£o nĂªn khĂ´ng cĂ³ vá»‹ trĂ­ ngoĂ i Ä‘á»i tháº­t nha.'],
    ['ban bao nhieu tuoi|may tuoi|tuoi cua ban', 'MĂ¬nh lĂ  bot nĂªn khĂ´ng cĂ³ tuá»•i nhÆ° con ngÆ°á»i.'],
    ['ban la nam hay nu|gioi tinh cua ban|ban la con trai hay con gai', 'MĂ¬nh lĂ  trá»£ lĂ½ áº£o, khĂ´ng cĂ³ giá»›i tĂ­nh.'],
    ['ban co ten khac khong|goi ban la gi|nen goi ban la gi', 'Báº¡n cĂ³ thá»ƒ gá»i mĂ¬nh lĂ  July nhĂ©!'],
    ['ban co ngu khong|ban co met khong|ban co nghi ngoi khong', 'MĂ¬nh khĂ´ng cáº§n ngá»§ hay nghá»‰ nhÆ° con ngÆ°á»i, nhÆ°ng báº¡n nhá»› nghá»‰ ngÆ¡i Ä‘áº§y Ä‘á»§ nhĂ©.'],
    ['ban co thong minh khong|ban thong minh khong', 'MĂ¬nh cá»‘ gáº¯ng tráº£ lá»i há»¯u Ă­ch nháº¥t cĂ³ thá»ƒ. Náº¿u chÆ°a Ä‘Ăºng, báº¡n cá»© nĂ³i rĂµ hÆ¡n nha.'],
    ['ban co that khong|ban co phai nguoi that khong|co phai nguoi khong', 'MĂ¬nh lĂ  bot trĂ² chuyá»‡n, khĂ´ng pháº£i ngÆ°á»i tháº­t.'],
    ['noi chuyen di|tro chuyen voi minh|tam su di|ke chuyen di', 'ÄÆ°á»£c chá»©! HĂ´m nay cĂ³ chuyá»‡n gĂ¬ thĂº vá»‹ muá»‘n ká»ƒ mĂ¬nh nghe khĂ´ng?'],
    ['minh dang buon|toi dang buon|tam trang khong tot', 'MĂ¬nh nghe báº¡n Ä‘Ă¢y. Náº¿u muá»‘n, báº¡n cĂ³ thá»ƒ ká»ƒ Ä‘iá»u gĂ¬ Ä‘ang lĂ m báº¡n khĂ´ng vui.'],
    ['minh dang vui|toi dang vui|hom nay vui qua', 'Nghe vui quĂ¡! Mong niá»m vui Ä‘Ă³ sáº½ kĂ©o dĂ i cáº£ ngĂ y nha.'],
    ['minh met|toi met|met moi qua|duoi qua', 'Báº¡n thá»­ nghá»‰ má»™t chĂºt, uá»‘ng nÆ°á»›c vĂ  thÆ° giĂ£n nhĂ©.'],
    ['minh chan|toi chan|khong biet lam gi|chan khong biet lam gi', 'Báº¡n cĂ³ thá»ƒ nghe nháº¡c, Ä‘á»c gĂ¬ Ä‘Ă³, chÆ¡i má»™t trĂ² nháº¹ nhĂ ng hoáº·c ká»ƒ mĂ¬nh nghe má»™t chá»§ Ä‘á» báº¡n thĂ­ch.'],
    ['minh lo lang|toi lo lang|dang hoi hop|hoi hop qua', 'HĂ­t thá»Ÿ cháº­m vĂ  chia nhá» viá»‡c cáº§n lĂ m cĂ³ thá»ƒ giĂºp báº¡n bĂ¬nh tÄ©nh hÆ¡n. Báº¡n khĂ´ng cáº§n giáº£i quyáº¿t má»i thá»© cĂ¹ng lĂºc.'],
    ['minh tuc|toi buc minh|kho chiu qua|dang gian', 'CĂ³ váº» báº¡n Ä‘ang khĂ³ chá»‹u. Thá»­ táº¡m dá»«ng má»™t chĂºt rá»“i nĂ³i chuyá»‡n khi bĂ¬nh tÄ©nh hÆ¡n nhĂ©.'],
    ['minh co the hoi khong|cho hoi chut|hoi chut duoc khong', 'Táº¥t nhiĂªn rá»“i! Báº¡n cá»© há»i Ä‘iá»u báº¡n muá»‘n biáº¿t.'],
    ['ban co the giup minh khong|giup toi voi|can giup do', 'MĂ¬nh sáº½ cá»‘ gáº¯ng. Báº¡n mĂ´ táº£ rĂµ Ä‘iá»u Ä‘ang cáº§n há»— trá»£ nhĂ©.'],
    ['minh khong hieu|khong hieu gi het|giai thich lai', 'KhĂ´ng sao nha. Báº¡n gá»­i pháº§n chÆ°a hiá»ƒu, mĂ¬nh sáº½ giáº£i thĂ­ch láº¡i Ä‘Æ¡n giáº£n hÆ¡n.'],
    ['noi ro hon|giai thich ro hon|chi tiet hon chut', 'ÄÆ°á»£c nha. Báº¡n muá»‘n mĂ¬nh lĂ m rĂµ pháº§n nĂ o?'],
    ['tra loi ngan gon|noi ngan thoi|rut gon lai', 'Oke, mĂ¬nh sáº½ tráº£ lá»i ngáº¯n gá»n hÆ¡n.'],
    ['noi chi tiet|phan tich ky|giai thich day du', 'ÄÆ°á»£c, mĂ¬nh sáº½ trĂ¬nh bĂ y tá»«ng Ă½ rĂµ rĂ ng hÆ¡n.'],
    ['lap lai di|nhac lai|noi lai cau vua roi', 'MĂ¬nh cĂ³ thá»ƒ nháº¯c láº¡i. Báº¡n muá»‘n mĂ¬nh láº·p láº¡i pháº§n nĂ o?'],
    ['khong phai|sai roi|ban nham roi', 'Cáº£m Æ¡n báº¡n Ä‘Ă£ nháº¯c! Báº¡n chá»‰ giĂºp mĂ¬nh chá»— chÆ°a Ä‘Ăºng Ä‘á»ƒ mĂ¬nh sá»­a nhĂ©.'],
    ['dung roi|chinh xac|chuan roi|chinh xac do', 'Tuyá»‡t, váº­y lĂ  mĂ¬nh hiá»ƒu Ä‘Ăºng Ă½ báº¡n rá»“i!'],
    ['khong sao dau|bo qua di|khong van de', 'Oke nha, mĂ¬nh tiáº¿p tá»¥c nhĂ©.'],
    ['that ha|co that khong|that khong vay', 'MĂ¬nh sáº½ cá»‘ gáº¯ng kiá»ƒm tra vĂ  giáº£i thĂ­ch rĂµ. Náº¿u lĂ  thĂ´ng tin má»›i, báº¡n nĂªn Ä‘á»‘i chiáº¿u nguá»“n Ä‘Ă¡ng tin cáº­y nhĂ©.'],
    ['tai sao vay|vi sao the|sao lai nhu vay', 'Báº¡n gá»­i thĂªm tĂ¬nh huá»‘ng cá»¥ thá»ƒ nhĂ©, mĂ¬nh sáº½ giáº£i thĂ­ch nguyĂªn nhĂ¢n.'],
    ['y nghia la gi|nghia la sao|la gi vay', 'Báº¡n gá»­i tá»« hoáº·c cĂ¢u cáº§n giáº£i nghÄ©a nha.'],
    ['dich giup minh|dich cau nay|translate', 'Báº¡n gá»­i ná»™i dung cáº§n dá»‹ch vĂ  ngĂ´n ngá»¯ muá»‘n dá»‹ch sang nhĂ©.'],
    ['viet giup minh|soan giup minh|viet mot doan', 'Báº¡n cho mĂ¬nh biáº¿t chá»§ Ä‘á» vĂ  kiá»ƒu vÄƒn phong mong muá»‘n nhĂ©.'],
    ['kiem tra chinh ta|sua loi chinh ta|kiem tra loi viet', 'Gá»­i Ä‘oáº¡n vÄƒn cá»§a báº¡n, mĂ¬nh sáº½ kiá»ƒm tra chĂ­nh táº£ vĂ  cĂ¡ch diá»…n Ä‘áº¡t.'],
    ['cho vi du|vi du di|lay mot vi du', 'ÄÆ°á»£c nha. Báº¡n nĂ³i rĂµ chá»§ Ä‘á» Ä‘á»ƒ mĂ¬nh Ä‘Æ°a vĂ­ dá»¥ phĂ¹ há»£p.'],
    ['ban co biet lap trinh khong|biet code khong|giup code', 'MĂ¬nh cĂ³ thá»ƒ há»— trá»£ giáº£i thĂ­ch vĂ  viáº¿t code. Báº¡n gá»­i ngĂ´n ngá»¯ hoáº·c Ä‘oáº¡n code Ä‘ang lĂ m nhĂ©.'],
    ['html la gi|css la gi|javascript la gi', 'HTML táº¡o cáº¥u trĂºc trang web, CSS Ä‘á»‹nh dáº¡ng giao diá»‡n, cĂ²n JavaScript xá»­ lĂ½ tÆ°Æ¡ng tĂ¡c.'],
    ['hoc code bat dau tu dau|muon hoc lap trinh|nen hoc code gi', 'Báº¡n cĂ³ thá»ƒ báº¯t Ä‘áº§u vá»›i HTML, CSS vĂ  JavaScript náº¿u muá»‘n lĂ m web. HĂ£y há»c tá»«ng pháº§n vĂ  thá»±c hĂ nh dá»± Ă¡n nhá».'],
    ['loi code|code bi loi|khong chay duoc code', 'Báº¡n gá»­i thĂ´ng bĂ¡o lá»—i vĂ  Ä‘oáº¡n code liĂªn quan, mĂ¬nh sáº½ giĂºp tĂ¬m nguyĂªn nhĂ¢n.'],
    ['discord la gi|hoi discord|ve discord', 'Discord lĂ  ná»n táº£ng trĂ² chuyá»‡n báº±ng tin nháº¯n, giá»ng nĂ³i vĂ  cá»™ng Ä‘á»“ng mĂ¡y chá»§.'],
    ['tao bot discord|lam bot discord|bot discord nhu the nao', 'Báº¡n cĂ³ thá»ƒ táº¡o á»©ng dá»¥ng bot trong Discord Developer Portal rá»“i dĂ¹ng thÆ° viá»‡n nhÆ° discord.js hoáº·c discord.py.'],
    ['minecraft la gi|hoi minecraft|ve minecraft', 'Minecraft lĂ  trĂ² chÆ¡i sandbox nÆ¡i ngÆ°á»i chÆ¡i khĂ¡m phĂ¡, xĂ¢y dá»±ng vĂ  sinh tá»“n trong tháº¿ giá»›i khá»‘i vuĂ´ng.'],
    ['tao server minecraft|mo server minecraft|lam may chu minecraft', 'Báº¡n cáº§n chá»n pháº§n má»m mĂ¡y chá»§, phiĂªn báº£n, cáº¥u hĂ¬nh tĂ i nguyĂªn vĂ  cĂ¡ch káº¿t ná»‘i. MĂ¬nh cĂ³ thá»ƒ hÆ°á»›ng dáº«n tá»«ng bÆ°á»›c.'],
    ['plugin minecraft|cai plugin|them plugin', 'Plugin thÆ°á»ng dĂ¹ng cho mĂ¡y chá»§ Paper hoáº·c Spigot. HĂ£y kiá»ƒm tra Ä‘Ăºng phiĂªn báº£n vĂ  táº£i tá»« nguá»“n Ä‘Ă¡ng tin cáº­y.'],
    ['mod minecraft|cai mod|them mod', 'Mod thÆ°á»ng cáº§n Ä‘Ăºng phiĂªn báº£n Minecraft vĂ  mod loader nhÆ° Fabric hoáº·c Forge.'],
    ['fabric la gi|forge la gi|paper la gi', 'Fabric vĂ  Forge lĂ  mod loader cho client; Paper lĂ  pháº§n má»m mĂ¡y chá»§ há»— trá»£ plugin Bukkit.'],
    ['minecraft bi crash|game bi vang|mo game khong len', 'Báº¡n gá»­i crash log hoáº·c latest.log cĂ¹ng danh sĂ¡ch mod Ä‘á»ƒ mĂ¬nh kiá»ƒm tra nhĂ©.'],
    ['ping cao|lag mang|mang bi lag', 'Báº¡n thá»­ kiá»ƒm tra káº¿t ná»‘i, táº¯t táº£i xuá»‘ng ná»n vĂ  so sĂ¡nh ping á»Ÿ nhiá»u mĂ¡y chá»§.'],
    ['fps thap|minecraft giat|game giat lag', 'HĂ£y kiá»ƒm tra mod tá»‘i Æ°u, khoáº£ng cĂ¡ch render, á»©ng dá»¥ng cháº¡y ná»n vĂ  driver Ä‘á»“ há»a phĂ¹ há»£p.'],
    ['cam on ban nhieu|cam on july|thanks july', ['KhĂ´ng cĂ³ gĂ¬ nha!', 'LuĂ´n sáºµn lĂ²ng há»— trá»£ báº¡n trong kháº£ nÄƒng cá»§a mĂ¬nh.']],
    ['xin chao july|hello july|hi july|alo july', ['July cĂ³ máº·t! Báº¡n cáº§n mĂ¬nh giĂºp gĂ¬?', 'Xin chĂ o! HĂ´m nay mĂ¬nh cĂ³ thá»ƒ há»— trá»£ gĂ¬ cho báº¡n?']],
    ['july oi|oi july|hey july', ['MĂ¬nh nghe Ä‘Ă¢y!', 'CĂ³ July Ä‘Ă¢y, báº¡n cáº§n gĂ¬ nĂ¨?']],
    ['july dau roi|bot dau roi|co ai khong', 'MĂ¬nh váº«n á»Ÿ Ä‘Ă¢y. Báº¡n cá»© nháº¯n nhĂ©!'],
    ['ban nghe thay khong|co doc duoc khong|co nhan duoc khong', 'MĂ¬nh nháº­n Ä‘Æ°á»£c tin nháº¯n cá»§a báº¡n rá»“i nha.'],
    ['chuc mot ngay tot lanh|ngay moi vui ve|good day', 'ChĂºc báº¡n má»™t ngĂ y tháº­t vui vĂ  thuáº­n lá»£i!'],
    ['chuc buoi toi|buoi toi vui ve|good evening', 'ChĂºc báº¡n buá»•i tá»‘i bĂ¬nh yĂªn vĂ  thÆ° giĂ£n nhĂ©!'],
    ['chuc cuoi tuan vui ve|cuoi tuan vui|happy weekend', 'ChĂºc báº¡n cuá»‘i tuáº§n vui váº», cĂ³ thá»i gian nghá»‰ ngÆ¡i vĂ  lĂ m Ä‘iá»u mĂ¬nh thĂ­ch!'],
    ['chuc mung|xin chuc mung|congratulations', 'ChĂºc má»«ng nha! Mong má»i Ä‘iá»u tá»‘t Ä‘áº¹p tiáº¿p tá»¥c Ä‘áº¿n vá»›i báº¡n.'],
    ['sinh nhat vui ve|happy birthday|chuc mung sinh nhat', 'ChĂºc má»«ng sinh nháº­t! ChĂºc báº¡n tuá»•i má»›i nhiá»u niá»m vui vĂ  Ä‘áº¡t Ä‘Æ°á»£c nhá»¯ng Ä‘iá»u mong muá»‘n.'],
    ['giang sinh vui ve|merry christmas|chuc noel vui', 'Merry Christmas! ChĂºc báº¡n má»™t mĂ¹a GiĂ¡ng sinh áº¥m Ă¡p vĂ  nhiá»u niá»m vui.'],
    ['nam moi vui ve|happy new year|chuc mung nam moi', 'ChĂºc má»«ng nÄƒm má»›i! ChĂºc báº¡n luĂ´n vui váº», há»c táº­p vĂ  lĂ m viá»‡c thuáº­n lá»£i.'],
    ['ban thich mau gi|mau yeu thich|thich mau nao', 'MĂ¬nh khĂ´ng cĂ³ sá»Ÿ thĂ­ch cĂ¡ nhĂ¢n, nhÆ°ng cĂ³ thá»ƒ giĂºp báº¡n phá»‘i mĂ u theo phong cĂ¡ch báº¡n thĂ­ch.'],
    ['goi y mau sac|phoi mau|chon mau nao', 'Báº¡n cĂ³ thá»ƒ phá»‘i Ä‘en-tráº¯ng Ä‘á»ƒ tá»‘i giáº£n, hoáº·c thĂªm má»™t mĂ u nháº¥n nhÆ° xanh pastel hay há»“ng nháº¡t.'],
    ['goi y ten|dat ten gi|nghi ten giup', 'Báº¡n cho mĂ¬nh biáº¿t tĂªn dĂ¹ng cho bot, server, nhĂ¢n váº­t hay dá»± Ă¡n nhĂ©.'],
    ['dat caption|viet caption|caption hay', 'Báº¡n muá»‘n caption dá»… thÆ°Æ¡ng, ngáº§u, hĂ i hÆ°á»›c hay tá»‘i giáº£n?'],
    ['viet bio|tieu su|gioi thieu ban than', 'MĂ¬nh cĂ³ thá»ƒ viáº¿t bio ngáº¯n, chuyĂªn nghiá»‡p hoáº·c cĂ¡ tĂ­nh. Báº¡n gá»­i vĂ i thĂ´ng tin muá»‘n Ä‘Æ°a vĂ o nhĂ©.'],
    ['tao avatar|lam avatar|anh dai dien', 'Báº¡n mĂ´ táº£ mĂ u sáº¯c, chá»§ Ä‘á» vĂ  phong cĂ¡ch avatar mong muá»‘n nhĂ©.'],
    ['tao logo|thiet ke logo|lam logo', 'Báº¡n gá»­i tĂªn thÆ°Æ¡ng hiá»‡u vĂ  phong cĂ¡ch muá»‘n hÆ°á»›ng tá»›i, mĂ¬nh sáº½ giĂºp lĂªn Ă½ tÆ°á»Ÿng logo.'],
    ['anh dep|hinh dep|tim anh', 'Báº¡n nĂ³i chá»§ Ä‘á» vĂ  phong cĂ¡ch hĂ¬nh áº£nh muá»‘n tĂ¬m nhĂ©.'],
    ['ban co the doc anh khong|xem anh duoc khong|phan tich anh', 'Báº¡n cĂ³ thá»ƒ gá»­i áº£nh vĂ o cuá»™c trĂ² chuyá»‡n Ä‘á»ƒ mĂ¬nh xem vĂ  há»— trá»£.'],
    ['file la gi|doc file|xem tep', 'Báº¡n gá»­i tá»‡p hoáº·c nĂ³i tĂªn tá»‡p vĂ  viá»‡c cáº§n lĂ m, mĂ¬nh sáº½ há»— trá»£ trong pháº¡m vi Ä‘á»c Ä‘Æ°á»£c.'],
    ['tai file o dau|gui file|xuat file', 'Náº¿u mĂ¬nh táº¡o Ä‘Æ°á»£c tá»‡p, mĂ¬nh sáº½ gá»­i Ä‘Æ°á»ng dáº«n táº£i ngay trong cuá»™c trĂ² chuyá»‡n.'],
    ['toi muon hoc|can hoc bai|giup hoc bai', 'Báº¡n gá»­i Ä‘á» bĂ i hoáº·c ná»™i dung cáº§n há»c, mĂ¬nh sáº½ hÆ°á»›ng dáº«n tá»«ng bÆ°á»›c.'],
    ['toan hoc|bai toan|giai toan', 'Báº¡n gá»­i Ä‘á» toĂ¡n cá»¥ thá»ƒ nhĂ©, mĂ¬nh sáº½ trĂ¬nh bĂ y cĂ¡ch giáº£i.'],
    ['vat ly|bai vat ly|hoi vat ly', 'Báº¡n gá»­i cĂ¢u há»i hoáº·c bĂ i táº­p Váº­t lĂ­ Ä‘á»ƒ mĂ¬nh há»— trá»£.'],
    ['hoa hoc|bai hoa|hoi hoa hoc', 'Báº¡n gá»­i ná»™i dung HĂ³a há»c cáº§n giáº£i thĂ­ch nhĂ©.'],
    ['lich su|bai lich su|hoi lich su', 'Báº¡n muá»‘n tĂ¬m hiá»ƒu giai Ä‘oáº¡n hoáº·c sá»± kiá»‡n lá»‹ch sá»­ nĂ o?'],
    ['dia ly|bai dia ly|hoi dia ly', 'Báº¡n gá»­i cĂ¢u há»i Äá»‹a lĂ­ hoáº·c áº£nh Ä‘á» bĂ i nhĂ©.'],
    ['tieng anh|hoc tieng anh|english', 'MĂ¬nh cĂ³ thá»ƒ giĂºp tá»« vá»±ng, ngá»¯ phĂ¡p, dá»‹ch vĂ  luyá»‡n viáº¿t tiáº¿ng Anh.'],
    ['ngu phap tieng anh|grammar|cau truc tieng anh', 'Báº¡n gá»­i cĂ¢u hoáº·c chá»§ Ä‘iá»ƒm ngá»¯ phĂ¡p cáº§n giáº£i thĂ­ch nha.'],
    ['tu vung tieng anh|hoc tu moi|vocabulary', 'Báº¡n muá»‘n há»c tá»« vá»±ng theo chá»§ Ä‘á» nĂ o?'],
    ['phat am|doc tieng anh|pronunciation', 'Báº¡n gá»­i tá»« hoáº·c cĂ¢u cáº§n luyá»‡n phĂ¡t Ă¢m, mĂ¬nh sáº½ hÆ°á»›ng dáº«n cĂ¡ch Ä‘á»c báº±ng phiĂªn Ă¢m vĂ  máº¹o Ä‘á»c.'],
    ['ke chuyen vui|noi gi vui|cho vui di', 'Má»™t cĂ¢u há»i vui nhĂ©: náº¿u cĂ³ thá»ƒ xĂ¢y má»™t tháº¿ giá»›i Minecraft báº¥t ká»³, báº¡n sáº½ chá»n chá»§ Ä‘á» gĂ¬?'],
    ['ke mot cau dua|noi dua di|dua vui', 'VĂ¬ sao láº­p trĂ¬nh viĂªn thĂ­ch bĂ³ng tá»‘i? VĂ¬ trong Ä‘Ă³ Ă­t bug hÆ¡nâ€¦ Ä‘Ă´i khi thĂ´i!'],
    ['cho minh dong luc|co vu minh|dong vien minh', 'Cá»© tiáº¿n tá»«ng bÆ°á»›c nhá» nhĂ©. Cháº­m má»™t chĂºt váº«n lĂ  Ä‘ang tiáº¿n vá» phĂ­a trÆ°á»›c.'],
    ['minh lam duoc|toi lam duoc khong|co nen tiep tuc', 'Báº¡n cĂ³ thá»ƒ thá»­ chia má»¥c tiĂªu thĂ nh nhá»¯ng pháº§n nhá» vĂ  hoĂ n thĂ nh tá»«ng pháº§n má»™t.'],
    ['that bai roi|minh lam hong|khong thanh cong', 'Má»™t láº§n chÆ°a thĂ nh cĂ´ng khĂ´ng cĂ³ nghÄ©a lĂ  báº¡n khĂ´ng thá»ƒ lĂ m Ä‘Æ°á»£c. HĂ£y xem mĂ¬nh há»c Ä‘Æ°á»£c gĂ¬ tá»« láº§n nĂ y nhĂ©.'],
    ['minh xin loi ban|toi xin loi|sorry july', 'KhĂ´ng sao nha. MĂ¬nh á»Ÿ Ä‘Ă¢y Ä‘á»ƒ há»— trá»£ báº¡n tiáº¿p tá»¥c.'],
    ['ban co ghet ai khong|ban co ghe ai|ghet khong', 'MĂ¬nh khĂ´ng cĂ³ cáº£m xĂºc cĂ¡ nhĂ¢n nhÆ° con ngÆ°á»i.'],
    ['ban co thich minh khong|ban quy minh khong', 'MĂ¬nh lĂ  bot nĂªn khĂ´ng cĂ³ tĂ¬nh cáº£m cĂ¡ nhĂ¢n, nhÆ°ng mĂ¬nh luĂ´n cĂ³ thá»ƒ trĂ² chuyá»‡n vĂ  há»— trá»£ báº¡n má»™t cĂ¡ch tĂ´n trá»ng.'],
    ['ban co nho minh khong|nho toi khong|biet minh la ai khong', 'MĂ¬nh cĂ³ thá»ƒ dá»±a vĂ o ná»™i dung Ä‘ang cĂ³ trong cuá»™c trĂ² chuyá»‡n Ä‘á»ƒ há»— trá»£ báº¡n.'],
    ['giu bi mat|bao mat thong tin|thong tin rieng tu', 'Báº¡n Ä‘á»«ng gá»­i máº­t kháº©u, mĂ£ OTP hoáº·c thĂ´ng tin nháº¡y cáº£m vĂ o khung chat nhĂ©.'],
    ['mat khau|quen mat khau|lo mat khau', 'Náº¿u quĂªn máº­t kháº©u, hĂ£y dĂ¹ng chá»©c nÄƒng khĂ´i phá»¥c chĂ­nh thá»©c cá»§a dá»‹ch vá»¥ vĂ  khĂ´ng chia sáº» mĂ£ xĂ¡c minh cho ngÆ°á»i khĂ¡c.'],
    ['tai khoan bi khoa|khong dang nhap duoc|loi dang nhap', 'Báº¡n kiá»ƒm tra thĂ´ng bĂ¡o lá»—i, káº¿t ná»‘i máº¡ng vĂ  thá»­ quy trĂ¬nh khĂ´i phá»¥c chĂ­nh thá»©c nhĂ©.'],
    ['web bi loi|trang web loi|khong vao duoc web', 'Báº¡n thá»­ táº£i láº¡i trang, kiá»ƒm tra máº¡ng vĂ  gá»­i áº£nh hoáº·c ná»™i dung lá»—i Ä‘á»ƒ mĂ¬nh xem nhĂ©.'],
    ['nut khong bam duoc|khong hoat dong|tinh nang khong chay', 'Báº¡n cho mĂ¬nh biáº¿t nĂºt nĂ o, thao tĂ¡c trÆ°á»›c Ä‘Ă³ vĂ  thiáº¿t bá»‹/trĂ¬nh duyá»‡t Ä‘ang dĂ¹ng nhĂ©.'],
    ['giao dien bi loi|hien thi sai|loi giao dien', 'Báº¡n gá»­i áº£nh chá»¥p mĂ n hĂ¬nh vĂ  mĂ´ táº£ pháº§n hiá»ƒn thá»‹ sai Ä‘á»ƒ mĂ¬nh kiá»ƒm tra.'],
    ['doi ngon ngu|tieng viet|language', 'Báº¡n tĂ¬m má»¥c cĂ i Ä‘áº·t ngĂ´n ngá»¯ cá»§a á»©ng dá»¥ng hoáº·c trang web Ä‘á»ƒ thay Ä‘á»•i náº¿u cĂ³ há»— trá»£.'],
    ['che do toi|dark mode|giao dien toi', 'Náº¿u á»©ng dá»¥ng cĂ³ há»— trá»£, báº¡n vĂ o pháº§n Giao diá»‡n hoáº·c Appearance Ä‘á»ƒ báº­t cháº¿ Ä‘á»™ tá»‘i.'],
    ['che do sang|light mode|giao dien sang', 'Náº¿u á»©ng dá»¥ng cĂ³ há»— trá»£, báº¡n vĂ o pháº§n Giao diá»‡n hoáº·c Appearance Ä‘á»ƒ báº­t cháº¿ Ä‘á»™ sĂ¡ng.'],
    ['xoa du lieu|xoa lich su|reset cai dat', 'HĂ£y kiá»ƒm tra ká»¹ trÆ°á»›c khi xĂ³a vĂ¬ thao tĂ¡c nĂ y cĂ³ thá»ƒ khĂ´ng khĂ´i phá»¥c Ä‘Æ°á»£c dá»¯ liá»‡u.'],
    ['cap nhat|update|phien ban moi', 'Báº¡n nĂªn cáº­p nháº­t tá»« trang chá»§ hoáº·c cá»­a hĂ ng á»©ng dá»¥ng chĂ­nh thá»©c vĂ  Ä‘á»c ghi chĂº phiĂªn báº£n.'],
    ['ung dung khong tuong thich|khong ho tro thiet bi|khong cai duoc app', 'Báº¡n kiá»ƒm tra yĂªu cáº§u há»‡ Ä‘iá»u hĂ nh, kiáº¿n trĂºc thiáº¿t bá»‹ vĂ  thĂ´ng tin tÆ°Æ¡ng thĂ­ch tá»« nhĂ  phĂ¡t triá»ƒn.'],
    ['may tinh cham|pc cham|windows cham', 'Báº¡n cĂ³ thá»ƒ kiá»ƒm tra á»©ng dá»¥ng khá»Ÿi Ä‘á»™ng cĂ¹ng Windows, dung lÆ°á»£ng trá»‘ng vĂ  má»©c sá»­ dá»¥ng CPU/RAM.'],
    ['chrome bi cham|trinh duyet cham|web cham', 'Thá»­ Ä‘Ă³ng tab khĂ´ng dĂ¹ng, táº¯t tiá»‡n Ă­ch khĂ´ng cáº§n thiáº¿t vĂ  cáº­p nháº­t trĂ¬nh duyá»‡t.'],
    ['wifi yeu|mat wifi|khong co internet', 'Báº¡n thá»­ kiá»ƒm tra router, káº¿t ná»‘i láº¡i Wi-Fi vĂ  xem thiáº¿t bá»‹ khĂ¡c cĂ³ vĂ o máº¡ng Ä‘Æ°á»£c khĂ´ng.'],
    ['hen gap lai july|gap lai sau|see you', 'Háº¹n gáº·p láº¡i báº¡n nha! ChĂºc báº¡n má»™t ngĂ y tá»‘t lĂ nh.'],
    ['bye bye|tam biet nha|chao nhe', 'Táº¡m biá»‡t nha, chĂºc báº¡n má»i Ä‘iá»u tá»‘t Ä‘áº¹p!'],
    ['gui loi chao|chao moi nguoi|hello everyone', 'Xin chĂ o má»i ngÆ°á»i! ChĂºc má»i ngÆ°á»i cĂ³ má»™t ngĂ y tháº­t vui.'],
    ['ban co cau hoi khong|hoi minh di|hoi toi di', 'Náº¿u Ä‘Æ°á»£c há»i, mĂ¬nh muá»‘n biáº¿t dá»± Ă¡n hoáº·c Ă½ tÆ°á»Ÿng nĂ o báº¡n Ä‘ang hĂ o há»©ng thá»±c hiá»‡n nháº¥t.'],
    ['khong biet nua|chua nghi ra|de minh xem', 'KhĂ´ng cáº§n vá»™i Ä‘Ă¢u. Khi nĂ o nghÄ© ra, báº¡n cá»© nháº¯n tiáº¿p nhĂ©.'],
    ['doi chut|cho chut|mot lat', 'Oke, báº¡n cá»© thong tháº£ nha.'],
    ['xong roi|hoan thanh roi|da xong', 'Tuyá»‡t vá»i! Báº¡n muá»‘n kiá»ƒm tra láº¡i káº¿t quáº£ khĂ´ng?'],
    ['bat dau thoi|tien hanh|let start', 'Báº¯t Ä‘áº§u thĂ´i! Báº¡n gá»­i yĂªu cáº§u Ä‘áº§u tiĂªn nhĂ©.'],
    ['co the lam nhanh khong|nhanh len|can gap', 'MĂ¬nh sáº½ tráº£ lá»i tháº³ng vĂ o pháº§n quan trá»ng nháº¥t cĂ³ thá»ƒ.'],
    ['ban co dang online khong|online khong|con hoat dong khong', 'MĂ¬nh Ä‘ang pháº£n há»“i trong cuá»™c trĂ² chuyá»‡n nĂ y nha.'],
    ['bot bi loi|july bi loi|khong tra loi', 'CĂ³ thá»ƒ cĂ¢u há»i chÆ°a khá»›p tá»« khĂ³a. Báº¡n thá»­ diá»…n Ä‘áº¡t cĂ¡ch khĂ¡c hoáº·c thĂªm chi tiáº¿t nhĂ©.'],
    ['khong co cau tra loi|khong tim thay|bot khong biet', 'MĂ¬nh chÆ°a cĂ³ cĂ¢u tráº£ lá»i phĂ¹ há»£p cho cĂ¢u Ä‘Ă³. Báº¡n thá»­ há»i cá»¥ thá»ƒ hÆ¡n nhĂ©.'],
    ['lam sao de hoi|cach su dung bot|su dung july', 'Báº¡n chá»‰ cáº§n nháº­p cĂ¢u há»i tá»± nhiĂªn vĂ o Ă´ chat. HĂ£y dĂ¹ng tá»« khĂ³a rĂµ rĂ ng Ä‘á»ƒ bot dá»… nháº­n diá»‡n hÆ¡n.'],
    ['them cau tra loi|cap nhat faq|them hoi dap', 'Báº¡n cĂ³ thá»ƒ thĂªm má»™t dĂ²ng FAQ má»›i trong máº£ng FAQ theo Ä‘Ăºng cáº¥u trĂºc Ä‘ang dĂ¹ng.'],
    ['cam on vi da giup|ban huu ich qua|rat huu ich', 'MĂ¬nh ráº¥t vui vĂ¬ cĂ¢u tráº£ lá»i cĂ³ Ă­ch vá»›i báº¡n!'],
    ['chuc ban vui ve|chuc july vui|have a nice day', 'Cáº£m Æ¡n báº¡n! ChĂºc báº¡n cÅ©ng cĂ³ má»™t ngĂ y tháº­t tuyá»‡t.'],
    ['tot lam|lam tot lam|good job', 'Cáº£m Æ¡n báº¡n nha! MĂ¬nh sáº½ tiáº¿p tá»¥c cá»‘ gáº¯ng há»— trá»£ tá»‘t hÆ¡n.'],
    ['that tuyet|qua tuyet|awesome', 'Tuyá»‡t quĂ¡! Cáº£m Æ¡n báº¡n Ä‘Ă£ chia sáº».'],
    ['minh dong y|toi dong y|agree', 'Oke, váº­y mĂ¬nh thá»‘ng nháº¥t nhÆ° tháº¿ nhĂ©.'],
    ['minh khong dong y|khong dong y|disagree', 'KhĂ´ng sao, báº¡n nĂ³i thĂªm lĂ½ do Ä‘á»ƒ mĂ¬nh hiá»ƒu gĂ³c nhĂ¬n cá»§a báº¡n nhĂ©.'],
    ['ban nghi sao|y kien cua ban|ban thay the nao', 'MĂ¬nh cĂ³ thá»ƒ phĂ¢n tĂ­ch Æ°u vĂ  nhÆ°á»£c Ä‘iá»ƒm náº¿u báº¡n cho biáº¿t tĂ¬nh huá»‘ng cá»¥ thá»ƒ.'],
    ['chon gi bay gio|nen chon cai nao|giua hai cai', 'Báº¡n cho mĂ¬nh biáº¿t cĂ¡c lá»±a chá»n vĂ  Ä‘iá»u báº¡n Æ°u tiĂªn, mĂ¬nh sáº½ giĂºp so sĂ¡nh.'],
    ['co nen mua khong|nen dung khong|co dang thu khong', 'Báº¡n gá»­i tĂªn sáº£n pháº©m hoáº·c dá»‹ch vá»¥ cĂ¹ng nhu cáº§u sá»­ dá»¥ng Ä‘á»ƒ mĂ¬nh Ä‘Ă¡nh giĂ¡ cĂ¡c Ä‘iá»ƒm cáº§n cĂ¢n nháº¯c.'],
    ['gia bao nhieu|bao nhieu tien|cost', 'Báº¡n Ä‘ang há»i giĂ¡ cá»§a mĂ³n Ä‘á»“ hoáº·c dá»‹ch vá»¥ nĂ o? GiĂ¡ cĂ³ thá»ƒ thay Ä‘á»•i theo nÆ¡i bĂ¡n vĂ  thá»i Ä‘iá»ƒm.'],
    ['tim thong tin|tra cuu|kiem tra thong tin', 'Báº¡n nĂªu rĂµ ná»™i dung cáº§n tra cá»©u nhĂ©. Vá»›i thĂ´ng tin má»›i, mĂ¬nh sáº½ Æ°u tiĂªn nguá»“n Ä‘Ă¡ng tin cáº­y.'],
    ['tin tuc moi|co gi moi|cap nhat moi', 'Báº¡n muá»‘n cáº­p nháº­t tin tá»©c vá» lÄ©nh vá»±c nĂ o?'],
    ['thoi tiet hom nay|troi the nao|hom nay mua khong', 'Báº¡n cho mĂ¬nh biáº¿t khu vá»±c cáº§n xem thá»i tiáº¿t nhĂ©.'],
    ['mui gio hien tai|bay gio may gio|gio dia phuong', () => 'Theo Ä‘á»“ng há»“ cá»§a thiáº¿t bá»‹, hiá»‡n táº¡i lĂ  ' + new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' }) + '.'],
    ['ngay hom nay|hom nay ngay may|lich hom nay', () => 'HĂ´m nay lĂ  ' + new Date().toLocaleDateString('vi', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }) + '.'],
    ['hen gio|nhac toi|dat nhac nho', 'MĂ¬nh khĂ´ng tá»± táº¡o nháº¯c nhá»Ÿ trong khung chat nĂ y, nhÆ°ng báº¡n cĂ³ thá»ƒ dĂ¹ng á»©ng dá»¥ng Lá»‹ch hoáº·c Nháº¯c viá»‡c trĂªn thiáº¿t bá»‹.'],
    ['ban co the gui tin nhan khong|gui message|nhan tin giup', 'MĂ¬nh cĂ³ thá»ƒ soáº¡n ná»™i dung Ä‘á»ƒ báº¡n sao chĂ©p, cĂ²n viá»‡c gá»­i cáº§n báº¡n thá»±c hiá»‡n trong á»©ng dá»¥ng tÆ°Æ¡ng á»©ng.'],
    ['ban co the mo app khong|mo ung dung|dieu khien may tinh', 'MĂ¬nh khĂ´ng thá»ƒ tá»± Ä‘iá»u khiá»ƒn thiáº¿t bá»‹ cá»§a báº¡n tá»« khung chat nĂ y.'],
    ['can lam gi tiep|buoc tiep theo|tiep theo la gi', 'Báº¡n gá»­i má»¥c tiĂªu hiá»‡n táº¡i hoáº·c káº¿t quáº£ vá»«a lĂ m, mĂ¬nh sáº½ gá»£i Ă½ bÆ°á»›c tiáº¿p theo.'],
    ['ket thuc|dung lai|stop', 'ÄÆ°á»£c nha, mĂ¬nh dá»«ng táº¡i Ä‘Ă¢y. Khi cáº§n há»— trá»£ ná»™i dung khĂ¡c, báº¡n cĂ³ thá»ƒ báº¯t Ä‘áº§u yĂªu cáº§u má»›i.']

    // ===== CĂ¡c chá»©c nÄƒng trong pháº§n Ä‘iá»u khiá»ƒn =====
    ,['dieu khien|dieu khien nhanh|bang dieu khien|chuc nang|cac chuc nang|july co gi', 'July cĂ³: Tá»•ng quan, Há»“ sÆ¡, Cá»™ng Ä‘á»“ng, Kho áº£nh, Treo Voice, Tráº£ lá»i tá»± Ä‘á»™ng vĂ  Shortcuts. Báº¡n muá»‘n há»i má»¥c nĂ o?'],
    ['tong quan|trang tong quan', 'Tá»•ng quan hiá»‡n ID ngÆ°á»i dĂ¹ng, thiáº¿t bá»‹, cĂ¡ch Ä‘Äƒng nháº­p, sá»‘ áº£nh trong kho, Ä‘iá»u khiá»ƒn nhanh vĂ  nháº­t kĂ½ hoáº¡t Ä‘á»™ng.'],
    ['bat july|tat july|cong tac july', 'CĂ´ng táº¯c "Báº­t July" náº±m á»Ÿ gĂ³c trĂªn cá»§a trang Tá»•ng quan, cáº¡nh Ä‘á»“ng há»“ thá»i gian Ä‘Ă£ má»Ÿ.'],
    ['chep id|copy id|id nguoi dung', 'á» trang Tá»•ng quan, báº¥m "ChĂ©p ID" Ä‘á»ƒ sao chĂ©p ID ngÆ°á»i dĂ¹ng.'],
    ['nhat ky|nhat ky hoat dong|xem loi|lich su hoat dong', 'Nháº­t kĂ½ hoáº¡t Ä‘á»™ng á»Ÿ trang Tá»•ng quan. Báº¥m "Táº¥t cáº£" hoáº·c "Lá»—i" Ä‘á»ƒ lá»c, nĂºt mÅ©i tĂªn trĂ²n Ä‘á»ƒ táº£i láº¡i.'],
    ['ho so|muc ho so|phan ho so', 'Há»“ sÆ¡ lĂ  nÆ¡i chá»‰nh tháº» Rich Presence, thĂªm keyframe, báº­t Timeline vĂ  xem trÆ°á»›c tháº».'],
    ['timeline|keyframe|them keyframe', 'Trong Há»“ sÆ¡, báº¥m "ThĂªm keyframe" rá»“i báº­t Timeline. NĂºt phĂ¡t á»Ÿ Ă´ Xem trÆ°á»›c sáº½ cháº¡y thá»­ láº§n lÆ°á»£t cĂ¡c tháº».'],
    ['rich presence la gi|loai hoat dong|dang choi|dang xem|dang nghe|dang stream', 'Rich Presence lĂ  tháº» hoáº¡t Ä‘á»™ng cá»§a báº¡n. Báº¡n chá»n loáº¡i nhÆ° Äang chÆ¡i, Äang xem, Äang nghe hoáº·c Äang stream. TrĂªn July Ä‘Ă¢y lĂ  báº£n xem trÆ°á»›c.'],
    ['treo voice|voice|kenh thoai|mic|tai nghe', 'VĂ o Treo Voice, nháº­p tĂªn kĂªnh rá»“i báº­t "Káº¿t ná»‘i". CĂ³ thá»ƒ báº­t hoáº·c táº¯t mic vĂ  tai nghe. Hiá»‡n Ä‘Ă¢y lĂ  báº£n demo, chÆ°a vĂ o kĂªnh Discord tháº­t.'],
    ['afk|che do afk|tra loi tu dong|tu dong tra loi', 'VĂ o Tráº£ lá»i tá»± Ä‘á»™ng, nháº­p tin nháº¯n rá»“i báº­t lĂªn (hoáº·c báº­t "Cháº¿ Ä‘á»™ AFK" á»Ÿ Tá»•ng quan). Hiá»‡n Ä‘Ă¢y lĂ  báº£n demo, chÆ°a gá»­i tin nháº¯n tháº­t.'],
    ['shortcut|shortcuts|them lenh|lenh tat|tao lenh', 'VĂ o Shortcuts, nháº­p tĂªn lá»‡nh (vĂ­ dá»¥ .work), ghi má»—i bÆ°á»›c má»™t dĂ²ng rá»“i báº¥m "ThĂªm lá»‡nh".'],
    ['kho anh la gi|xoa anh|quan ly anh', 'Kho áº£nh lĂ  nÆ¡i táº£i lĂªn, xĂ³a vĂ  chá»n áº£nh lá»›n, áº£nh nhá» cho tháº».']
    ,['web nay la gi|july la gi|trang web nay', 'July lĂ  báº£ng Ä‘iá»u khiá»ƒn Ä‘á»ƒ táº¡o tháº» hoáº¡t Ä‘á»™ng, quáº£n lĂ½ áº£nh, treo voice, tráº£ lá»i tá»± Ä‘á»™ng vĂ  lá»‡nh táº¯t. Má»™t sá»‘ pháº§n Ä‘ang lĂ  demo.']
    ,['co mat phi khong|mien phi khong|gia july', 'MĂ¬nh khĂ´ng tháº¥y thĂ´ng tin vá» phĂ­ trong trang nĂ y.']
    ,['luu tu dong|co tu luu khong|mat du lieu', 'CĂ´ng táº¯c tá»± lÆ°u. Khi tháº¥y thanh "Thay Ä‘á»•i chÆ°a lÆ°u" thĂ¬ báº¥m "LÆ°u ngay".']
    ,['huy thay doi|hoan tac', 'Báº¥m "Há»§y" trĂªn thanh "Thay Ä‘á»•i chÆ°a lÆ°u". Trong trĂ¬nh chá»‰nh tháº», má»—i má»¥c cÅ©ng cĂ³ nĂºt hoĂ n tĂ¡c.']
    ,['dien thoai|mobile', 'Trang cĂ³ bá»‘ cá»¥c cho mĂ n hĂ¬nh nhá», báº¡n má»Ÿ báº±ng trĂ¬nh duyá»‡t Ä‘iá»‡n thoáº¡i Ä‘Æ°á»£c.']
    ,['nen tang|playstation|xbox|meta quest', 'Trong trĂ¬nh chá»‰nh tháº», chá»n Ná»n táº£ng: MĂ¡y tĂ­nh, Meta Quest, Xbox hoáº·c PlayStation.']
    ,['loai hoat dong', 'CĂ³ Äang chÆ¡i, Äang xem, Äang nghe, Äang stream, Äang thi Ä‘áº¥u vĂ  Spotify.']
    ,['bot co phai ai khong|ban la ai that khong', 'MĂ¬nh lĂ  bot tráº£ lá»i theo dá»¯ liá»‡u cĂ³ sáºµn, chÆ°a pháº£i mĂ´ hĂ¬nh AI.']
    ,['bot hoat dong the nao|sao bot biet', 'MĂ¬nh nháº­n ra chá»§ Ä‘á» vĂ  Ă½ báº¡n muá»‘n há»i, rá»“i chá»n cĂ¢u tráº£ lá»i phĂ¹ há»£p. Má»™t sá»‘ tráº¡ng thĂ¡i mĂ¬nh Ä‘á»c ngay trĂªn trang.']
  ];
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

  const norm = s => ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/Ä‘/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const faq = text => {
    let best = null, score = 0;
    for (const [keys, reply] of FAQ) {
      // cá»¥m tá»« dĂ i hÆ¡n Ä‘Æ°á»£c Æ°u tiĂªn
      const s = Math.max(0, ...keys.split('|').map(k => text.includes(` ${k} `) ? k.length : 0));
      if (s > score) { score = s; best = reply; }
    }
    if (Array.isArray(best)) return best[Math.floor(Math.random() * best.length)];
    return typeof best === 'function' ? best() : best; // null = khĂ´ng biáº¿t, khĂ´ng tráº£ lá»i
  };
  // ===== Bá»™ hiá»ƒu cĂ¢u há»i: nháº­n ra CHá»¦ Äá»€ + Ă MUá»N Há»I rá»“i má»›i tráº£ lá»i =====
  const checked = k => document.querySelector(`[data-k="${k}"]`)?.checked;
  const read = id => document.getElementById(id)?.textContent.trim();
  const onOff = (k, t) => () => `${t} hiá»‡n Ä‘ang ${checked(k) ? 'Báº¬T' : 'Táº®T'}.`;
  // T(tá»« khĂ³a, { la: lĂ  gĂ¬, bat: cĂ¡ch báº­t/lĂ m, tat: cĂ¡ch táº¯t/xĂ³a, dau: á»Ÿ Ä‘Ă¢u, loi: khi lá»—i, that: tháº­t hay demo, tt: tráº¡ng thĂ¡i hiá»‡n táº¡i })
  const T = (keys, a) => ({ keys: keys.split('|'), a });
  const TOPICS = [
    T('treo voice|voice|kenh thoai|phong voice', { la: 'Treo Voice mĂ´ phá»ng viá»‡c treo tĂ i khoáº£n trong má»™t kĂªnh thoáº¡i, cĂ³ Ä‘á»“ng há»“ Ä‘áº¿m thá»i gian.', bat: 'CĂ¡ch báº­t Treo Voice:\n1. VĂ o má»¥c Treo Voice.\n2. Nháº­p tĂªn kĂªnh.\n3. Gáº¡t cĂ´ng táº¯c "Káº¿t ná»‘i".\nBáº¡n cÅ©ng cĂ³ thá»ƒ gáº¡t nhanh á»Ÿ Tá»•ng quan.', tat: 'Gáº¡t táº¯t cĂ´ng táº¯c "Káº¿t ná»‘i" á»Ÿ má»¥c Treo Voice, hoáº·c cĂ´ng táº¯c Treo Voice á»Ÿ Tá»•ng quan.', dau: 'TrĂªn thanh trĂªn cĂ¹ng cĂ³ má»¥c Treo Voice. á» Tá»•ng quan cÅ©ng cĂ³ cĂ´ng táº¯c nhanh.', loi: 'Kiá»ƒm tra cĂ´ng táº¯c "Káº¿t ná»‘i" Ä‘Ă£ báº­t chÆ°a. LÆ°u Ă½ Ä‘Ă¢y lĂ  báº£n demo nĂªn tĂ i khoáº£n khĂ´ng vĂ o kĂªnh Discord tháº­t.', that: 'Treo Voice hiá»‡n lĂ  báº£n demo, chÆ°a káº¿t ná»‘i Discord tháº­t.', tt: onOff('voiceOn', 'Treo Voice') }),
    T('mic|micro|microphone', { la: 'CĂ´ng táº¯c Mic Ä‘áº·t tráº¡ng thĂ¡i micro khi Treo Voice.', bat: 'VĂ o Treo Voice rá»“i gáº¡t báº­t "Mic".', tat: 'VĂ o Treo Voice rá»“i gáº¡t táº¯t "Mic".', dau: 'CĂ´ng táº¯c Mic náº±m trong má»¥c Treo Voice.', that: 'ÄĂ¢y lĂ  demo nĂªn khĂ´ng thu Ă¢m tá»« mĂ¡y cá»§a báº¡n.', tt: onOff('mic', 'Mic') }),
    T('tai nghe|headphone|loa', { la: 'CĂ´ng táº¯c Tai nghe Ä‘áº·t tráº¡ng thĂ¡i nghe khi Treo Voice.', bat: 'VĂ o Treo Voice rá»“i gáº¡t báº­t "Tai nghe".', tat: 'VĂ o Treo Voice rá»“i gáº¡t táº¯t "Tai nghe".', dau: 'CĂ´ng táº¯c Tai nghe náº±m trong má»¥c Treo Voice.', tt: onOff('ear', 'Tai nghe') }),
    T('afk|tra loi tu dong|tu dong tra loi|auto reply', { la: 'Cháº¿ Ä‘á»™ AFK lĂ  tin nháº¯n tráº£ lá»i sáºµn khi báº¡n váº¯ng máº·t.', bat: '1. VĂ o Tráº£ lá»i tá»± Ä‘á»™ng.\n2. Nháº­p tin nháº¯n.\n3. Gáº¡t "Báº­t" (hoáº·c báº­t "Cháº¿ Ä‘á»™ AFK" á»Ÿ Tá»•ng quan).', tat: 'Gáº¡t táº¯t "Cháº¿ Ä‘á»™ AFK" á»Ÿ Tá»•ng quan hoáº·c cĂ´ng táº¯c "Báº­t" trong Tráº£ lá»i tá»± Ä‘á»™ng.', dau: 'Má»¥c Tráº£ lá»i tá»± Ä‘á»™ng trĂªn thanh trĂªn cĂ¹ng.', loi: 'ÄĂ¢y lĂ  báº£n demo nĂªn chÆ°a gá»­i tin nháº¯n tháº­t cho ai.', that: 'Tráº£ lá»i tá»± Ä‘á»™ng hiá»‡n lĂ  demo.', tt: onOff('replyOn', 'Cháº¿ Ä‘á»™ AFK') }),
    T('shortcut|shortcuts|lenh tat|lenh', { la: 'Shortcuts lĂ  cĂ¡c lá»‡nh táº¯t gá»“m nhiá»u bÆ°á»›c, báº¡n tá»± Ä‘áº·t tĂªn.', bat: '1. VĂ o Shortcuts.\n2. Nháº­p tĂªn lá»‡nh, vĂ­ dá»¥ .work\n3. Má»—i dĂ²ng ghi má»™t bÆ°á»›c.\n4. Báº¥m "ThĂªm lá»‡nh".', tat: 'Trong Shortcuts, báº¥m "XĂ³a" á»Ÿ lá»‡nh muá»‘n bá».', dau: 'Má»¥c Shortcuts trĂªn thanh trĂªn cĂ¹ng.', loi: 'HĂ£y Ä‘iá»n cáº£ tĂªn lá»‡nh vĂ  cĂ¡c bÆ°á»›c rá»“i báº¥m "ThĂªm lá»‡nh".', tt: () => 'Báº¡n Ä‘ang cĂ³ ' + (read('scn') || '0 lá»‡nh') + '.' }),
    T('rich presence|the hoat dong|the', { la: 'Rich Presence lĂ  tháº» hoáº¡t Ä‘á»™ng: tĂªn, chi tiáº¿t, tráº¡ng thĂ¡i, áº£nh, Ä‘á»“ng há»“ vĂ  nĂºt.', bat: 'VĂ o Há»“ sÆ¡, báº¥m chá»‰nh tháº» trong keyframe, sá»­a ná»™i dung rá»“i báº¥m "LÆ°u".', tat: 'Trong keyframe báº¡n cĂ³ thá»ƒ táº¯t pháº§n tháº» Rich Presence.', dau: 'Trong má»¥c Há»“ sÆ¡.', loi: 'Thá»­ báº¥m LÆ°u rá»“i táº£i láº¡i. Tháº» chá»‰ lĂ  báº£n xem trÆ°á»›c, khĂ´ng hiá»‡n lĂªn Discord tháº­t.', that: 'Tháº» hiá»‡n lĂ  báº£n xem trÆ°á»›c, chÆ°a Ä‘áº©y lĂªn Discord.' }),
    T('anh lon', { la: 'áº¢nh lá»›n lĂ  áº£nh vuĂ´ng chĂ­nh cá»§a tháº».', bat: 'Má»Ÿ trĂ¬nh chá»‰nh tháº», chá»n má»¥c "áº¢nh lá»›n" rá»“i báº¥m vĂ o má»™t áº£nh trong kho.', dau: 'Má»¥c "áº¢nh lá»›n" trong trĂ¬nh chá»‰nh tháº».' }),
    T('anh nho', { la: 'áº¢nh nhá» lĂ  áº£nh trĂ²n á»Ÿ gĂ³c áº£nh lá»›n.', bat: 'Trong trĂ¬nh chá»‰nh tháº» chá»n "áº¢nh nhá»" rá»“i chá»n áº£nh.', tat: 'Trong má»¥c "áº¢nh nhá»", báº¥m "Bá» áº£nh nhá»".', dau: 'Trong trĂ¬nh chá»‰nh tháº».' }),
    T('kho anh|anh|hinh', { la: 'Kho áº£nh chá»©a cĂ¡c áº£nh dĂ¹ng cho tháº» vĂ  hĂ¬nh ná»n.', bat: 'VĂ o Kho áº£nh, báº¥m chá»n tá»‡p Ä‘á»ƒ táº£i lĂªn. Cáº§n Ä‘Äƒng nháº­p trÆ°á»›c. áº¢nh Ä‘Æ°á»£c cáº¯t vuĂ´ng 512Ă—512.', tat: 'Trong Kho áº£nh, báº¥m xĂ³a á»Ÿ áº£nh muá»‘n bá».', dau: 'Má»¥c Kho áº£nh trĂªn thanh trĂªn cĂ¹ng.', loi: 'Kiá»ƒm tra báº¡n Ä‘Ă£ Ä‘Äƒng nháº­p, tá»‡p Ä‘Ăºng lĂ  áº£nh vĂ  máº¡ng á»•n Ä‘á»‹nh.', tt: () => 'Kho cá»§a báº¡n Ä‘ang cĂ³ ' + (read('nimg') || '0') + ' áº£nh.' }),
    T('keyframe|timeline', { la: 'Keyframe lĂ  má»™t tráº¡ng thĂ¡i cá»§a tháº». Timeline cháº¡y láº§n lÆ°á»£t cĂ¡c keyframe.', bat: 'VĂ o Há»“ sÆ¡, báº¥m "ThĂªm keyframe", báº­t "Timeline", rá»“i báº¥m nĂºt phĂ¡t á»Ÿ Ă´ Xem trÆ°á»›c.', tat: 'Gáº¡t táº¯t "Timeline" trong Há»“ sÆ¡.', dau: 'Trong má»¥c Há»“ sÆ¡.', loi: 'Cáº§n tá»« 2 keyframe trá»Ÿ lĂªn má»›i tháº¥y tháº» Ä‘á»•i qua láº¡i.', tt: onOff('tl', 'Timeline') }),
    T('dong ho|bo dem|timer|dem nguoc', { la: 'Bá»™ Ä‘áº¿m thá»i gian hiá»‡n thá»i gian Ä‘Ă£ trĂ´i qua hoáº·c cĂ²n láº¡i trĂªn tháº».', bat: 'Trong trĂ¬nh chá»‰nh tháº», má»Ÿ "Bá»™ Ä‘áº¿m thá»i gian" vĂ  báº­t "Hiá»‡n Ä‘á»“ng há»“". Chá»‰ Ä‘áº·t má»‘c káº¿t thĂºc thĂ¬ Ä‘áº¿m ngÆ°á»£c.', tat: 'Táº¯t "Hiá»‡n Ä‘á»“ng há»“" trong má»¥c Bá»™ Ä‘áº¿m thá»i gian.', loi: 'Muá»‘n láº·p láº¡i cáº§n Ä‘á»§ má»‘c báº¯t Ä‘áº§u vĂ  káº¿t thĂºc.' }),
    T('party|so nguoi', { la: 'Party hiá»‡n sá»‘ ngÆ°á»i, vĂ­ dá»¥ (2/5), cáº¡nh Tráº¡ng thĂ¡i.', bat: 'Trong trĂ¬nh chá»‰nh tháº» má»Ÿ "Party", báº­t lĂªn vĂ  nháº­p hai sá»‘ lá»›n hÆ¡n 0.', tat: 'Táº¯t "Báº­t Party".' }),
    T('nut watch|watch|youtube|twitch', { la: 'NĂºt Watch dáº«n tá»›i video YouTube hoáº·c Twitch.', bat: 'Chá»n loáº¡i "Äang stream", má»Ÿ má»¥c "NĂºt Watch" vĂ  dĂ¡n link.', loi: 'Link pháº£i lĂ  https cá»§a YouTube hoáº·c Twitch vĂ  loáº¡i pháº£i lĂ  Äang stream.' }),
    T('spotify|nghe nhac', { la: 'Tháº» Spotify cĂ³ nĂºt "Nghe cĂ¹ng".', bat: 'Chá»n loáº¡i Spotify, má»Ÿ "NĂºt Spotify" vĂ  dĂ¡n link open.spotify.com.', loi: 'Kiá»ƒm tra loáº¡i hoáº¡t Ä‘á»™ng lĂ  Spotify vĂ  link Ä‘Ăºng Ä‘á»‹nh dáº¡ng.' }),
    T('nut|nut bam|button', { la: 'Tháº» cĂ³ tá»‘i Ä‘a 2 nĂºt kĂ¨m link.', bat: 'Má»Ÿ "NĂºt 1" hoáº·c "NĂºt 2", nháº­p chá»¯ (tá»‘i Ä‘a 32 kĂ½ tá»±) vĂ  link https://', tat: 'XĂ³a chá»¯ cá»§a nĂºt.', loi: 'NĂºt cáº§n cĂ³ chá»¯ vĂ  link báº¯t Ä‘áº§u báº±ng https://' }),
    T('cong dong|mau the|preset', { la: 'Cá»™ng Ä‘á»“ng lĂ  nÆ¡i chia sáº» vĂ  dĂ¹ng tháº» máº«u.', bat: 'VĂ o Cá»™ng Ä‘á»“ng, báº¥m "Chia sáº» tháº» hiá»‡n táº¡i lĂªn cá»™ng Ä‘á»“ng".', tat: 'Báº¡n cĂ³ thá»ƒ xĂ³a máº«u do chĂ­nh mĂ¬nh chia sáº».', dau: 'Má»¥c Cá»™ng Ä‘á»“ng trĂªn thanh trĂªn cĂ¹ng.', loi: 'Chia sáº» cáº§n Ä‘Äƒng nháº­p vĂ  cĂ³ máº¡ng.' }),
    T('thoi tiet|nhiet do', { la: 'Thá»i tiáº¿t láº¥y tá»« Open-Meteo theo thĂ nh phá»‘ báº¡n chá»n.', bat: 'Báº¥m â‹®, chá»n tab Thá»i tiáº¿t, gĂµ tĂªn thĂ nh phá»‘ rá»“i nháº¥n Enter.', dau: 'NĂºt â‹®, tab Thá»i tiáº¿t.', loi: 'Kiá»ƒm tra máº¡ng rá»“i chá»n láº¡i thĂ nh phá»‘.' }),
    T('mui gio', { la: 'MĂºi giá» dĂ¹ng cho biáº¿n thá»i gian trĂªn tháº».', bat: 'Báº¥m â‹®, tab MĂºi giá»: chá»n trong danh sĂ¡ch, dĂ¹ng giá» thiáº¿t bá»‹ hoáº·c Ä‘á»“ng bá»™ theo thĂ nh phá»‘.', dau: 'NĂºt â‹®, tab MĂºi giá».' }),
    T('bien|placeholder', { la: 'Biáº¿n tá»± thay báº±ng dá»¯ liá»‡u: {city}, {temp:c}, {weather}, {humidity}, {time}.', bat: 'á» Ă´ nháº­p trong trĂ¬nh chá»‰nh tháº», chá»n "{ } Biáº¿n" Ä‘á»ƒ chĂ¨n.', loi: 'Biáº¿n thá»i tiáº¿t chá»‰ hiá»‡n khi Ä‘Ă£ táº£i Ä‘Æ°á»£c thá»i tiáº¿t.' }),
    T('giao dien|mau sac|hinh nen|anh nen|theme', { la: 'Báº¡n Ä‘á»•i Ä‘Æ°á»£c mĂ u ná»n, khung, mĂ u nháº¥n, áº£nh ná»n vĂ  hiá»‡u á»©ng.', bat: 'Báº¥m â‹®, tab Giao diá»‡n. CĂ³ sáºµn bá»™ Äen, ÄĂªm xanh, Há»“ng, Rá»«ng. Xong báº¥m "LÆ°u thay Ä‘á»•i".', tat: 'Chá»n láº¡i bá»™ "Äen", áº£nh ná»n "KhĂ´ng", hiá»‡u á»©ng "KhĂ´ng".', dau: 'NĂºt â‹®, tab Giao diá»‡n.', loi: 'ÄĂ³ng há»™p mĂ  chÆ°a lÆ°u thĂ¬ giao diá»‡n trá»Ÿ vá» nhÆ° cÅ©.' }),
    T('tai khoan|account|acc', { la: 'Báº¡n cĂ³ thá»ƒ lÆ°u tá»‘i Ä‘a 2 tĂ i khoáº£n July vĂ  chuyá»ƒn qua láº¡i.', bat: 'Báº¥m "Quáº£n lĂ½ tĂ i khoáº£n", chá»n "+ ThĂªm tĂ i khoáº£n".', tat: 'Trong Quáº£n lĂ½ tĂ i khoáº£n, báº¥m "Gá»¡".', dau: 'NĂºt Quáº£n lĂ½ tĂ i khoáº£n trĂªn thanh trĂªn cĂ¹ng.', loi: 'PhiĂªn háº¿t háº¡n thĂ¬ thĂªm láº¡i tĂ i khoáº£n. Äá»«ng gá»­i máº­t kháº©u vĂ o khung chat.' }),
    T('phien|phien dang nhap|thiet bi', { la: 'PhiĂªn Ä‘Äƒng nháº­p cho biáº¿t thiáº¿t bá»‹ nĂ o Ä‘ang dĂ¹ng tĂ i khoáº£n.', tat: 'Báº¥m â‹®, tab PhiĂªn Ä‘Äƒng nháº­p, rá»“i "ÄÄƒng xuáº¥t" hoáº·c "ÄÄƒng xuáº¥t cĂ¡c phiĂªn khĂ¡c".', dau: 'NĂºt â‹®, tab PhiĂªn Ä‘Äƒng nháº­p.', loi: 'Tháº¥y thiáº¿t bá»‹ láº¡ thĂ¬ Ä‘Äƒng xuáº¥t cĂ¡c phiĂªn khĂ¡c vĂ  Ä‘á»•i máº­t kháº©u.' }),
    T('nhat ky|log', { la: 'Nháº­t kĂ½ ghi láº¡i cĂ¡c thao tĂ¡c gáº§n Ä‘Ă¢y.', dau: 'Trang Tá»•ng quan, bĂªn cáº¡nh Äiá»u khiá»ƒn nhanh.', bat: 'Báº¥m "Táº¥t cáº£" hoáº·c "Lá»—i" Ä‘á»ƒ lá»c, nĂºt trĂ²n Ä‘á»ƒ táº£i láº¡i.' }),
    T('id', { la: 'ID lĂ  mĂ£ cá»§a tĂ i khoáº£n July.', bat: 'á» Tá»•ng quan báº¥m "ChĂ©p ID".', dau: 'Trang Tá»•ng quan.', tt: () => 'ID cá»§a báº¡n: ' + (read('uid') || 'chÆ°a cĂ³') })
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
  // chá»‹u lá»—i gĂµ sai 1 kĂ½ tá»± (tá»« dĂ i tá»« 5 chá»¯)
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
    // há»i ná»‘i tiáº¿p: "cĂ²n táº¯t thĂ¬ sao?"
    if (!topic && intent && words.length <= 5 && lastTopic?.a[intent]) topic = lastTopic;
    const chat = faq(text);
    if (topic && (intent || !chat)) {
      lastTopic = topic;
      const r = topic.a[intent] || topic.a.la;
      return typeof r === 'function' ? r() : r;
    }
    return chat || 'MĂ¬nh chÆ°a hiá»ƒu Ă½ báº¡n. Báº¡n thá»­ há»i kiá»ƒu: "cĂ¡ch báº­t treo voice", "AFK Ä‘ang báº­t chÆ°a", "Ä‘á»•i áº£nh ná»n á»Ÿ Ä‘Ă¢u".';
  };
  // ===== TRĂ’ CHUYá»†N: bot nhá»› Ä‘ang nĂ³i chuyá»‡n gĂ¬, há»i láº¡i vĂ  nĂ³i tiáº¿p =====
  // Má»—i chuyá»‡n: say = cĂ¢u má»Ÿ (kĂ¨m cĂ¢u há»i), next = [tá»« khĂ³a tráº£ lá»i, cĂ¢u Ä‘Ă¡p, chuyá»‡n ná»‘i tiáº¿p], other = cĂ¢u Ä‘Ă¡p khi khĂ´ng khá»›p
  const has2 = (t, keys) => new RegExp(` (${keys}) `).test(t);
  const CHAT = {
    an: { on: 'an com|an chua|an gi chua|doi bung|doi qua|them an|an gi bay gio|an gi ngon|doi muon chet',
      say: ['Nháº¯c tá»›i Äƒn lĂ  tháº¥y vui rá»“i Ä‘Ă³. Báº¡n Äƒn gĂ¬ chÆ°a?', 'á»¦a, Ä‘Ă³i bá»¥ng háº£? Báº¡n Äƒn gĂ¬ chÆ°a Ä‘Ă³?'],
      next: [['chua|chua an|dang doi|doi', ['Trá»i, Ä‘á»«ng Ä‘á»ƒ bá»¥ng Ä‘Ă³i nha. Báº¡n Ä‘ang thĂ¨m mĂ³n gĂ¬?'], 'mon'], ['roi|an roi|moi an|vua an', ['Giá»i ta. Nay Äƒn mĂ³n gĂ¬ váº­y, ká»ƒ nghe vá»›i?'], 'mon']],
      other: ['Vá»¥ Äƒn uá»‘ng lĂ  pháº£i tĂ­nh ká»¹ Ă  nha. Báº¡n thĂ¨m mĂ³n gĂ¬ nháº¥t lĂºc nĂ y?'], then: 'mon' },
    mon: { next: [['pho|bun|hu tieu|mi|banh canh', ['MĂ³n nÆ°á»›c háº£, hĂºp miáº¿ng nĂ³ng nĂ³ng lĂ  Ä‘Ă£. Báº¡n thĂ­ch bá» nhiá»u á»›t khĂ´ng?']], ['com|com tam', ['CÆ¡m thĂ¬ cháº¯c bá»¥ng khá»i bĂ n. CĂ³ miáº¿ng sÆ°á»n nÆ°á»›ng ná»¯a lĂ  háº¿t Ă½ ha.']], ['tra sua|che|banh|kem', ['Äá»“ ngá»t ná»¯a háº£, nghe lĂ  tháº¥y thĂ¨m giĂ¹m luĂ´n. LĂ¢u lĂ¢u tá»± thÆ°á»Ÿng cÅ©ng vui ha.']]],
      other: ['Nghe cÅ©ng háº¥p dáº«n Ä‘Ă³. MĂ³n Ä‘Ă³ báº¡n Äƒn á»Ÿ nhĂ  hay mua ngoĂ i?', 'á»’, mĂ³n Ä‘Ă³ cĂ³ gĂ¬ mĂ  báº¡n mĂª váº­y?'] },
    hoc: { on: 'di hoc|hoc ve|o truong|di thi|sap thi|kiem tra|bai tap nhieu|hoc hanh',
      say: ['Chuyá»‡n há»c háº£, ká»ƒ nghe coi. Dáº¡o nĂ y há»c cĂ³ cÄƒng khĂ´ng?'],
      next: [['cang|met|kho|nhieu|ap luc|chan', ['Nghe lĂ  tháº¥y Ä‘uá»‘i giĂ¹m rá»“i. MĂ´n nĂ o hĂ nh báº¡n dá»¯ nháº¥t?'], 'mon_hoc'], ['binh thuong|on|khong|de|vui', ['Váº­y lĂ  Ä‘á»¡ rá»“i. CĂ³ mĂ´n nĂ o báº¡n tháº¥y thĂ­ch khĂ´ng?'], 'mon_hoc']],
      other: ['Rá»“i sao ná»¯a, ká»ƒ tiáº¿p Ä‘i. MĂ´n nĂ o lĂ m báº¡n Ä‘á»ƒ Ă½ nháº¥t?'], then: 'mon_hoc' },
    mon_hoc: { other: ['Ă€, mĂ´n Ä‘Ă³ ha. Báº¡n káº¹t á»Ÿ pháº§n nĂ o, hay táº¡i tháº§y cĂ´ giáº£ng nhanh quĂ¡?', 'Ra lĂ  mĂ´n Ä‘Ă³. Báº¡n thĂ­ch hay sá»£ nĂ³ hÆ¡n?'] },
    lam: { on: 'di lam|tan lam|tang ca|sep|cong viec|dong nghiep',
      say: ['Äi lĂ m cháº¯c cÅ©ng nhiá»u chuyá»‡n ha. Nay cĂ´ng viá»‡c sao rá»“i?'],
      next: [['met|cang|ap luc|chan|buc|tang ca|nhieu', ['Cá»±c cho báº¡n ghĂª. Má»‡t vĂ¬ viá»‡c nhiá»u hay vĂ¬ ngÆ°á»i ta lĂ m mĂ¬nh bá»±c?']], ['on|binh thuong|vui|tot', ['Nghe á»•n Ă¡p Ä‘Ă³. CĂ³ chuyá»‡n gĂ¬ vui á»Ÿ chá»— lĂ m khĂ´ng?']]],
      other: ['Váº­y háº£. Rá»“i lĂºc Ä‘Ă³ báº¡n lĂ m sao?'] },
    ngu: { on: 'mat ngu|khong ngu duoc|chua ngu|thuc khuya|buon ngu',
      say: ['á»¦a, chuyá»‡n ngá»§ nghĂª sao Ä‘Ă³? Báº¡n Ä‘ang buá»“n ngá»§ hay lĂ  tráº±n trá»c?'],
      next: [['buon ngu|met|duoi', ['Váº­y thĂ¬ Ä‘i ngá»§ Ä‘i nĂ¨, chuyá»‡n gĂ¬ mai nĂ³i tiáº¿p cÅ©ng Ä‘Æ°á»£c.']], ['tran troc|khong ngu duoc|mat ngu|suy nghi', ['Náº±m hoĂ i mĂ  máº¯t cá»© má»Ÿ lĂ  khĂ³ chá»‹u láº¯m. Trong Ä‘áº§u Ä‘ang nghÄ© chuyá»‡n gĂ¬ váº­y?'], 'tam_su']],
      other: ['Nhá»› Ä‘á»«ng thá»©c khuya quĂ¡ nha. MĂ  sao giá» nĂ y cĂ²n thá»©c Ä‘Ă³?'] },
    game: { on: 'choi game|minecraft ne|lien quan|free fire|roblox|leo rank',
      say: ['Game háº£, chá»§ Ä‘á» nĂ y vui nĂ¨. Báº¡n Ä‘ang chÆ¡i game gĂ¬?'],
      other: ['Nghe cuá»‘n Ä‘Ă³. Báº¡n thĂ­ch chÆ¡i má»™t mĂ¬nh hay rá»§ báº¡n bĂ¨?', 'GhĂª nha. ChÆ¡i game Ä‘Ă³ cĂ³ pha nĂ o nhá»› Ä‘á»i khĂ´ng?'] },
    nhac: { on: 'bai hat|nghe bai gi|ca si|thich nhac',
      say: ['NĂ³i tá»›i nháº¡c nĂ¨. Dáº¡o nĂ y báº¡n hay nghe bĂ i gĂ¬?'],
      other: ['BĂ i Ä‘Ă³ há»£p nghe lĂºc nĂ o nháº¥t, theo báº¡n?', 'á»’, báº¡n thĂ­ch nĂ³ vĂ¬ giai Ä‘iá»‡u hay vĂ¬ lá»i?'] },
    yeu: { on: 'crush|nguoi yeu|that tinh|chia tay|thich mot nguoi|bi tu choi',
      say: ['á»’, chuyá»‡n tĂ¬nh cáº£m háº£. Äang vui hay Ä‘ang ráº§u Ä‘Ă³?'],
      next: [['vui|hanh phuc|thich lam', ['Nghe lĂ  tháº¥y tim bay bay rá»“i. NgÆ°á»i Ä‘Ă³ cĂ³ gĂ¬ lĂ m báº¡n thĂ­ch váº­y?']], ['rau|buon|chia tay|that tinh|tu choi|dau', ['ThÆ°Æ¡ng báº¡n ghĂª, chuyá»‡n nĂ y Ä‘au thiá»‡t. Báº¡n muá»‘n ká»ƒ tá»« Ä‘áº§u khĂ´ng, mĂ¬nh nghe.'], 'tam_su']],
      other: ['Rá»“i ngÆ°á»i Ä‘Ă³ biáº¿t báº¡n nghÄ© váº­y chÆ°a?'] },
    buon: { on: 'buon|buon qua|chan doi|co don|ap luc|stress|muon khoc|tam su',
      say: ['Sao váº­y nĂ¨? CĂ³ chuyá»‡n gĂ¬ thĂ¬ cá»© ká»ƒ, mĂ¬nh Ä‘ang nghe Ä‘Ă¢y.'], then: 'tam_su' },
    tam_su: { next: [['khong co gi|thoi|khong muon noi|bo di', ['á»ª, chÆ°a muá»‘n nĂ³i cÅ©ng khĂ´ng sao. Khi nĂ o muá»‘n thĂ¬ mĂ¬nh nghe nha.'], null]],
      other: ['á»ª, mĂ¬nh nghe nĂ¨. Rá»“i sao ná»¯a?', 'Chuyá»‡n váº­y thĂ¬ buá»“n cÅ©ng pháº£i thĂ´i. LĂºc Ä‘Ă³ báº¡n tháº¥y sao?', 'Nghe náº·ng lĂ²ng thiá»‡t. CĂ³ ai ngoĂ i Ä‘á»i biáº¿t chuyá»‡n nĂ y chÆ°a?', 'Cáº£m Æ¡n báº¡n Ä‘Ă£ ká»ƒ. Báº¡n nghÄ© Ä‘iá»u gĂ¬ lĂ m báº¡n khĂ³ chá»‹u nháº¥t trong chuyá»‡n Ä‘Ă³?'], then: 'tam_su' },
    vui: { on: 'vui qua|dang vui|tin vui|duoc diem cao|dau roi|trung thuong',
      say: ['Ui, nghe cĂ³ tin vui. Ká»ƒ liá»n Ä‘i, chuyá»‡n gĂ¬ váº­y?'],
      other: ['ÄĂ£ quĂ¡ ta! Váº­y Ä‘á»‹nh Äƒn má»«ng sao Ä‘Ă¢y?', 'ChĂºc má»«ng nha, xá»©ng Ä‘Ă¡ng Ä‘Ă³. Ai lĂ  ngÆ°á»i báº¡n khoe Ä‘áº§u tiĂªn?'] },
    chan: { on: 'chan qua|dang chan|khong co gi lam|ranh qua|noi chuyen di|noi gi di|tro chuyen',
      say: ['Ráº£nh thĂ¬ tĂ¡m chĂºt Ä‘i. Báº¡n muá»‘n nghe chuyá»‡n hay ká»ƒ mĂ¬nh nghe ngĂ y hĂ´m nay?'],
      next: [['nghe chuyen|ke chuyen|ke di|chuyen di|nghe', ['Ok, ngá»“i ngay ngáº¯n nha. CĂ³ con mĂ¨o ngĂ y nĂ o cÅ©ng ra Ä‘áº§u háº»m ngá»“i chá». Ai cÅ©ng tÆ°á»Ÿng nĂ³ chá» chá»§. Muá»‘n biáº¿t nĂ³ chá» gĂ¬ khĂ´ng?'], 'meo'], ['ke|hom nay|ngay', ['MĂ¬nh hĂ³ng Ä‘Ă¢y. HĂ´m nay cĂ³ gĂ¬ Ä‘Ă¡ng nhá»› nháº¥t?'], 'tam_su']],
      other: ['Váº­y Ä‘á»•i mĂ³n nha: báº¡n thĂ­ch biá»ƒn hay nĂºi hÆ¡n?'], then: 'bien' },
    meo: { next: [['co|muon|ke|tiep|gi|sao|u|uh', ['NĂ³ chá» xe cĂ¡ cá»§a cĂ´ TÆ° Ä‘i ngang. Chá»§ nĂ³ biáº¿t Ä‘Æ°á»£c thĂ¬ dá»—i nguyĂªn buá»•i chiá»u, cĂ²n nĂ³ váº«n ngá»§ ngon lĂ nh. Báº¡n cĂ³ nuĂ´i con gĂ¬ khĂ´ng?'], 'thu']], other: ['ThĂ´i Ä‘á»ƒ dĂ nh Ä‘oáº¡n káº¿t, khi nĂ o muá»‘n nghe thĂ¬ nháº¯n "ká»ƒ tiáº¿p" nha.'], then: 'meo' },
    thu: { on: 'con meo|con cho|thu cung|nuoi meo|nuoi cho', say: ['NhĂ  báº¡n nuĂ´i bĂ© nĂ o háº£? Ká»ƒ nghe vá»›i.'], other: ['Nghe cÆ°ng ghĂª. BĂ© Ä‘Ă³ cĂ³ táº­t gĂ¬ máº¯c cÆ°á»i khĂ´ng?', 'Váº­y á»Ÿ nhĂ  ai chiá»u nĂ³ nháº¥t?'] },
    bien: { next: [['bien', ['Biá»ƒn ha, nghe sĂ³ng vá»›i Äƒn háº£i sáº£n lĂ  háº¿t sáº£y. Báº¡n Ä‘i biá»ƒn láº§n gáº§n nháº¥t há»“i nĂ o?']], ['nui|rung', ['NĂºi thĂ¬ mĂ¡t máº», sĂ¡ng ngáº¯m mĂ¢y thĂ­ch láº¯m. Báº¡n thĂ­ch Ä‘i vá»›i ai?']]], other: ['CÅ©ng Ä‘Æ°á»£c ha. Náº¿u Ä‘Æ°á»£c Ä‘i Ä‘Ă¢u Ä‘Ă³ ngay bĂ¢y giá» thĂ¬ báº¡n chá»n Ä‘Ă¢u?'] },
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
    // cĂ¢u nĂ³i vá» viá»‡c muá»‘n cháº¿t hoáº·c tá»± lĂ m Ä‘au: luĂ´n tráº£ lá»i nghiĂªm tĂºc, khĂ´ng Ä‘Ă¹a
    if (has2(t, 'tu tu|tu sat|muon chet|khong muon song|chang muon song|ket thuc cuoc doi|tu lam dau|rach tay') && !has2(t, '(doi|met|nong|lanh|buon ngu|tuc|so|cuoi) muon chet')) {
      flow = 'tam_su';
      return 'MĂ¬nh ráº¥t lo khi nghe báº¡n nĂ³i váº­y. Báº¡n quan trá»ng, vĂ  báº¡n khĂ´ng nĂªn á»Ÿ má»™t mĂ¬nh lĂºc nĂ y.\nHĂ£y gá»i hoáº·c nháº¯n ngay cho má»™t ngÆ°á»i báº¡n tin tÆ°á»Ÿng vĂ  nhá» há» Ä‘áº¿n vá»›i báº¡n. Náº¿u Ä‘ang nguy hiá»ƒm, gá»i 115. Náº¿u báº¡n dÆ°á»›i 18 tuá»•i, gá»i 111.\nBáº¡n Ä‘ang á»Ÿ má»™t mĂ¬nh khĂ´ng?';
    }
    // nhá»› tĂªn
    const n = q.match(/(?:mĂ¬nh|tĂ´i|tui|em|anh|chá»‹) tĂªn (?:lĂ  )?([\p{L} ]{1,20})/iu) || q.match(/^tĂªn (?:mĂ¬nh|tĂ´i|tui|em) lĂ  ([\p{L} ]{1,20})/iu);
    if (n && !/ (gĂ¬|chi) *$/i.test(' ' + n[1])) {
      myName = n[1].trim();
      try { localStorage.setItem('jb-name', myName); } catch {}
      return `ChĂ o ${myName} nha, mĂ¬nh nhá»› tĂªn báº¡n rá»“i. HĂ´m nay cá»§a báº¡n sao rá»“i?`;
    }
    if (has2(t, 'ten minh la gi|ten toi la gi|minh ten gi|toi ten gi|nho ten minh khong'))
      return myName ? `Báº¡n tĂªn ${myName} chá»© gĂ¬, mĂ¬nh nhá»› mĂ .` : 'Báº¡n chÆ°a nĂ³i tĂªn cho mĂ¬nh nghe. Báº¡n tĂªn gĂ¬ váº­y?';
    // há»i vá» chá»©c nÄƒng cá»§a web thĂ¬ Ä‘á»ƒ pháº§n há»— trá»£ tráº£ lá»i
    if (has2(t, 'treo voice|afk|shortcut|shortcuts|kho anh|keyframe|timeline|rich presence|giao dien|tai khoan|cong dong|mui gio|dang nhap|nhat ky|hinh nen|anh nen|nut|the')
        && has2(t, 'bat|tat|cach|lam sao|o dau|la gi|loi|xoa|them|doi')) { flow = null; return null; }
    // Ä‘ang nĂ³i dá»Ÿ má»™t chuyá»‡n
    const cur = CHAT[flow];
    for (const [keys, replies, to] of cur?.next || [])
      if (has2(t, keys)) { flow = to || null; return pick(replies); }
    // báº¯t Ä‘áº§u chuyá»‡n má»›i
    for (const [id, c] of Object.entries(CHAT))
      if (c.on && id !== flow && has2(t, c.on)) { flow = c.next ? id : c.then || id; return pick(c.say); }
    // cĂ¢u Ä‘á»‡m ngáº¯n
    if (has2(t, 'haha|hihi|hehe|kkk')) return pick(['CÆ°á»i váº­y lĂ  vui rá»“i ha.', 'Haha, cĂ³ gĂ¬ vui ká»ƒ nghe kĂ© vá»›i.']);
    if (has2(t, 'vay ha|that ha|vay a')) return pick(['á»ªa Ä‘Ă³. CĂ²n báº¡n tháº¥y sao?', 'Thiá»‡t mĂ . Báº¡n nghÄ© sao?']);
    if (has2(t, 'tam biet|bye|ngu ngon|cam on|may gio|thu may')) { flow = null; return null; }
    if (cur?.other) { flow = cur.then || null; return pick(cur.other); }
    return null;
  };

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
/* viá»n sĂ¡ng xoay quanh avatar, vĂ²ng tá»a nháº¹ */
#jb-btn::before{content:"";position:absolute;inset:-3px;z-index:-1;border-radius:50%;background:conic-gradient(#a78bfa,#f0abfc,#67e8f9,#a78bfa);animation:jb-spin 3s linear infinite}
#jb-btn::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:2px solid #a78bfa;pointer-events:none;animation:jb-ping 2.4s ease-out infinite}
@keyframes jb-spin{to{rotate:1turn}}@keyframes jb-ping{from{opacity:.8}70%,to{opacity:0;scale:1.45}}
/* khung chat bung ra vĂ  thu láº¡i */
#jb{transform-origin:bottom right;animation:jb-open .45s cubic-bezier(.34,1.56,.64,1);box-shadow:0 18px 50px #000a,0 0 28px #a78bfa30}
#jb.out{animation:jb-open .22s ease-in reverse forwards;pointer-events:none}
@keyframes jb-open{from{opacity:0;transform:translateY(24px) scale(.6)}}
/* tin nháº¯n náº£y vĂ o tá»« Ä‘Ăºng phĂ­a */
#jb-log>*{transform-origin:bottom left;animation:jb-pop .45s cubic-bezier(.34,1.56,.64,1) both}#jb-log>.me2{transform-origin:bottom right}
@keyframes jb-pop{from{opacity:0;transform:translateY(14px) scale(.7)}}
#jb-log .reply{animation:jb-pop .4s cubic-bezier(.34,1.56,.64,1)}
#jb-log .dots{background:linear-gradient(100deg,#1a1a1d 30%,#35294f 50%,#1a1a1d 70%);background-size:220% 100%;animation:jb-shine 1.4s linear infinite}.dots span{background:#c4b5fd}
@keyframes jb-shine{from{background-position:120% 0}to{background-position:-100% 0}}
#jb-log .row2.mine{align-self:flex-end;justify-content:flex-end;transform-origin:bottom right}#jb-log .row2 img{object-fit:cover}
#jb header small{margin-left:auto;font-weight:400;font-size:11px;color:#8d8d94}
</style><button id="jb-btn" aria-label="Há»i July"><img src="${AVA}" alt=""></button>
<div id="jb" hidden><header><img src="${AVA}" alt="">Há»i July<small id="jb-st" role="status"></small></header><div id="jb-log"></div><form><input placeholder="Nháº­p cĂ¢u há»i..." aria-label="CĂ¢u há»i"></form></div>`);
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
    if (mine) { // avatar tĂ i khoáº£n Ä‘ang dĂ¹ng, láº¥y tá»« trang
      node = document.createElement('div'); node.className = 'row2 mine';
      const img = document.createElement('img'); img.alt = '';
      img.src = document.getElementById('me')?.getAttribute('src') || document.getElementById('avatar')?.getAttribute('src')
        || 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#444"/><circle cx="12" cy="9" r="4" fill="#fff"/><path d="M4 22c0-10 16-10 16 0z" fill="#fff"/></svg>');
      node.append(d, img);
    }
    logBox.append(node); logBox.scrollTop = logBox.scrollHeight;
    return node;
  };
  // bot "Ä‘ang suy nghÄ©": hiá»‡n 3 cháº¥m, rá»“i thay báº±ng cĂ¢u tráº£ lá»i
  let readyAt = 0, pending = 0;
  const status = () => { document.getElementById('jb-st').textContent = pending ? 'Ä‘ang suy nghÄ©â€¦' : ''; };
  const think = text => {
    const node = say('', false), bubble = node.lastChild;
    bubble.className = 'dots';
    bubble.setAttribute('aria-label', 'July Ä‘ang suy nghÄ©');
    bubble.append(...[1, 2, 3].map(() => document.createElement('span')));
    logBox.scrollTop = logBox.scrollHeight;
    // cĂ¢u dĂ i nghÄ© lĂ¢u hÆ¡n má»™t chĂºt; tráº£ lá»i theo Ä‘Ăºng thá»© tá»± há»i
    const wait = 2200 + Math.min(text.length * 15, 1800) + Math.random() * 800; // khoáº£ng 2,2â€“4,8 giĂ¢y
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
    if (box.hidden || box.classList.contains('out')) { box.classList.remove('out'); box.hidden = false; input.focus(); if (!logBox.children.length) think(myName ? `${myName} quay láº¡i rá»“i nĂ¨. HĂ´m nay sao rá»“i?` : 'ChĂ o báº¡n, mĂ¬nh lĂ  July. HĂ´m nay cá»§a báº¡n tháº¿ nĂ o?'); }
    else { box.classList.add('out'); closing = setTimeout(() => { box.hidden = true; box.classList.remove('out'); }, 220); }
  };
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const q = input.value.trim().slice(0, 200);
    if (!q) return;
    say(q, true); input.value = '';
    const a = talk(q) || answer(q);
    if (a) think(a);
  };
})();
