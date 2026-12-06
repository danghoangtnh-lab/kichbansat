# Biến thể phòng HSVIP1: bà Lan là hung thủ. Sinh tools/vu-an/bien-the/hoa-su-HSVIP1.json (chỉ các phần đổi so với bản gốc).
import json, sys, copy, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
B = json.load(open(os.path.join(ROOT, "tools/vu-an/hoa-su.json"), encoding="utf-8"))
ch = {c["id"]: copy.deepcopy(c) for c in B["characters"]}

def rep(s, a, b):
    assert a in s, a[:60]
    return s.replace(a, b)

# ---------- Quân: chỉ đổi những gì anh nhìn thấy ----------
q = ch["NV1"]; st = "\n".join(q["story"])
st = rep(st, "ngay sau lưng ông có một người đứng sát, mặc áo màu sáng.", "ngay sau lưng ông có một bóng người đứng sát, dáng mảnh, khoác thứ gì sáng màu trùm qua vai.")
st = rep(st, "Chú Hiền đã ngồi đó, nhưng chú đã thay sang áo gi-lê xám. Bà Lan, chú Tư và cô Diệp cũng có mặt.",
         "Chú Hiền đã ngồi đó, vẫn chiếc áo len kem, mặt xám ngoét. Bà Lan, chú Tư và cô Diệp cũng có mặt. Bà Lan không còn khoác chiếc khăn choàng len màu kem bà quấn suốt bữa tối, chỉ còn tấm áo dài nhung, tóc hơi rối, người thơm nồng mùi nước hoa hồng như vừa xức lại.")
q["story"] = st.split("\n")

# ---------- Tư ----------
t = ch["NV5"]; st = "\n".join(t["story"])
st = rep(st, "22:58 tôi về phòng khách. Bác sĩ Hiền mặc áo gi-lê ngồi đó cùng bà Lan.",
         "22:58 tôi về phòng khách. Bác sĩ Hiền ngồi đó với cây đèn pin, rồi bà Lan cầm nến xuống, đi từ cầu thang chính, tay bà run đến mức sáp nến nhỏ cả xuống thảm.")
t["story"] = st.split("\n")

# ---------- Lan: hung thủ ----------
L = ch["NV2"]
L["look"] = "Áo dài nhung đỏ đô, khăn choàng len kem"
L["culprit"] = True
L["story"] = [
"Tôi là Hà Thu Lan, bốn mươi hai tuổi. Người ta gọi tôi là bà Thịnh, vợ kế của ông chủ đồn điền Thịnh Phát. Mười năm trước tôi còn đứng hát ở một phòng trà ở Sài Gòn, dưới ánh đèn vàng và những tràng vỗ tay. Năm 1988 tôi cưới anh Thịnh. Ai cũng bảo tôi đổi giọng hát lấy vàng. Có lẽ họ đúng một nửa. Nửa còn lại là tôi đã từng nghĩ mình được yêu. Chúng tôi không có con. Mấy năm nay, căn biệt thự này lạnh hơn cả sương Đà Lạt. Anh Thịnh nghiêm khắc, đa nghi, nhìn tôi như nhìn một món đồ trang trí đã cũ. Thứ duy nhất của đời ca sĩ tôi còn giữ là lọ nước hoa hồng, ngày nào cũng xức.",
"Trong nhà này không ai đứng về phía tôi. Quân, con chồng tôi, không thèm giấu vẻ khinh bỉ. Chú Tư quản gia trung thành với Quân hơn với tôi. Còn cô thư ký Diệp trẻ trung, kín đáo, được anh Thịnh đối xử dịu dàng đến lạ. Người duy nhất còn lịch sự với tôi là bác sĩ Hiền. Ông khám cho tôi, kê cho tôi thuốc an thần Diazepam 5 mg, mỗi tối một viên. Phòng ông nằm ngay đối diện phòng tôi trên tầng hai, chung một phòng tắm nhỏ.",
"Ba năm nay tôi có anh Khoa, một nhạc công ở Sài Gòn, người duy nhất còn nhìn tôi như một người đàn bà. Tôi đã rút dần khoảng bốn mươi cây vàng từ tiền của chồng để Khoa mở một phòng trà. Tháng trước tôi biết anh Thịnh thuê thám tử. Bản báo cáo nằm trong một phong bì vàng trong két sắt thư phòng. Tôi biết mã két là 1986, năm bà Ngân mất, vì từng đứng sau cửa nhìn anh mở. Nếu phong bì ấy đến tay luật sư, tôi ra đi tay trắng với cái danh đàn bà ngoại tình, lừa tiền chồng, còn Khoa sẽ bị kiện. Tôi đã ba mươi tám tuổi khi bỏ sân khấu, giờ bốn mươi hai. Tôi không còn giọng để hát lại từ đầu.",
"Trong bữa tối, khi anh Thịnh nói \"trong nhà này có người đã phản bội tôi\", anh nhìn thẳng vào tôi. Mai luật sư đến lúc 9 giờ. Tôi chỉ còn đêm nay. Tối ấy tôi mặc áo dài nhung đỏ đô, khoác chiếc khăn choàng len màu kem có tua dài mà Khoa mua cho tôi ở chợ Đà Lạt, nói dối anh Thịnh là tự mua.",
"20:30 tôi về phòng, viết dở một bức thư cho Khoa. 21:50 tôi xuống bếp tự pha một cốc trà gừng mật ong. Chú Tư đòi pha giúp, tôi gạt đi, quay lưng lại, đổ gói bột hai viên thuốc ngủ đã nghiền sẵn vào cốc. Gói giấy tôi nhét vào túi áo. 22:00 đi ngang phòng khách, nghe chuông đồng hồ điểm 10 giờ, thấy Quân ngồi uống rượu, tôi vo gói giấy ném vào sọt rác cạnh lò sưởi. Trong thư phòng, anh Thịnh nhấp vài ngụm rồi đặt cốc xuống, nhìn tôi: \"Ngày mai em sẽ biết anh biết những gì.\" 22:10 tôi ra về, cốc trà còn gần đầy. Tôi lo anh uống không đủ để ngủ say.",
"Tôi lên phòng ngồi chờ trong bóng tối, khăn choàng vẫn trên vai vì phòng lạnh. 22:15 tôi nghe cửa phòng đối diện mở, bác sĩ Hiền đi về phía cầu thang phụ rồi xuống dưới. 22:32 ông quay lên, đóng cửa. Tôi nghĩ ông xuống bếp hay đi đâu đó, cũng chẳng quan tâm. Đợi thêm một phút, tôi rón rén mở cửa, đi cầu thang phụ xuống hành lang đông. Sàn gỗ kêu cót két dưới chân, tôi chỉ mong ông Hiền đã ngủ.",
"22:34 tôi đẩy cửa thư phòng. Đèn còn sáng. Anh Thịnh không ngủ. Anh ngồi trước két sắt mở toang, tay cầm chính cái phong bì vàng, như đang chờ tôi. Anh cười: \"Em tưởng mấy viên thuốc của ông Hiền làm anh ngủ được à? Sáng mai luật sư sẽ đọc hết cho cả nhà nghe. Hết rồi, Lan.\" Tôi van xin, giọng tôi lạc đi, tôi chỉ nói được \"anh Thịnh... xin anh...\". Anh quay lưng lại, cúi xuống cất phong bì vào két, như thể tôi không còn ở đó nữa. Mười năm làm vợ, tôi chưa bao giờ bị coi rẻ đến vậy.",
"Khoảng 22:40, tôi cầm chiếc chặn giấy bằng đồng hình con nghê trên bàn. Tôi đánh vào sau đầu anh, phía bên phải. Anh gục xuống, bàn tay quờ lên vai tôi, nắm lấy mép chiếc khăn choàng rồi giật mạnh. Một túm tua len đứt ra trong tay anh. Rồi anh nằm im.",
"Tôi không biết vì sao lúc ấy mình lại tỉnh như vậy. Tôi lấy phong bì vàng trong két, để mặc két mở. Tôi lau chặn giấy bằng vạt khăn rồi ném xuống gầm bàn. Tôi nhớ lời chú Tư hay khoe chiếc đồng hồ quả lắc chưa bao giờ sai một phút, nhớ rằng người khám xác đêm nay sẽ là ông Hiền, và ông sẽ nhìn đồng hồ. Tôi vặn kim tới 23:15, nhặt một tờ giấy nháp trong sọt rác gấp lại, chèn cho quả lắc đứng yên. Đến 23:15 tôi sẽ ngồi cạnh một người đàn ông ai cũng tin.",
"22:48 tôi ra khỏi thư phòng, lên cầu thang phụ. Tay tôi dính máu, có lẽ đã quệt lên tay vịn. Vừa tới đầu cầu thang thì 22:50 điện tắt phụt. Tôi chạy về phòng, đóng sập cửa. Trong bóng tối tôi ném phong bì vàng vào lò sưởi nhỏ trong phòng; vội quá, tôi không chắc nó đã cháy hết. Chiếc khăn choàng quá to, đốt thì cả tầng hai sẽ ngửi thấy mùi len cháy, nên tôi cuộn lại nhét xuống đáy tủ áo. Tôi sang phòng tắm chung rửa tay trong chậu, lau bằng chiếc khăn mặt vắt ở đó, rồi xức thêm nước hoa cho át mùi. 22:55 dưới nhà có tiếng đồ vỡ rất lớn, tôi suýt đánh rơi cây nến.",
"22:58 tôi cầm nến xuống phòng khách bằng cầu thang chính. Bác sĩ Hiền đã ngồi đó với cây đèn pin. Rồi chú Tư bước vào, nói lỡ tay làm vỡ cái bình trước cửa thư phòng, gõ cửa không thấy ông chủ trả lời. Tôi vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền anh ấy.\" 23:00 Quân và cô Diệp xuống. 23:05 tôi nhờ Quân ra nhà xe nổ máy phát. Rồi tôi ngồi sát bên ông Hiền cạnh lò sưởi, nói chuyện không ngừng, không rời ông nửa bước. Hai lần tôi hỏi ông mấy giờ rồi, và nhắc to theo cho cả phòng nghe: \"Mới 11 giờ 10\", rồi \"11 giờ 15 rồi đấy\". 23:30 cô Diệp hét lên. Ông Hiền quỳ xuống khám, liếc chiếc đồng hồ dừng ở 23:15 rồi nói đúng điều tôi cần: chết khoảng 15 đến 20 phút trước. Ông còn ngửi ra thuốc an thần trong cốc trà, và nói to lên. Tôi gật đầu nhận ngay chuyện ấy, khóc rằng tôi chỉ muốn chồng ngủ ngon. Một người đàn bà nhận bỏ thuốc ngủ thì người ta sẽ nghĩ bà ta ngốc, chứ không nghĩ bà ta giết người.",
"Trước mặt mọi người, câu chuyện của tôi phải là: \"22:10 tôi rời thư phòng, lên phòng viết thư, không ra khỏi phòng cho đến khi mất điện thì cầm nến xuống.\" Ai hỏi chiếc khăn choàng, tôi sẽ nói làm đổ trà gừng lên nên cởi ra để trên phòng. Nhưng tôi biết còn những kẽ hở: túm tua len trong tay anh Thịnh, chiếc khăn rách dưới đáy tủ, đống tro chưa cháy hết trong lò sưởi phòng tôi, chậu nước và chiếc khăn mặt trong phòng tắm chung, vệt máu trên tay vịn cầu thang phụ. Và ông Hiền ở ngay phòng đối diện. Nếu đêm nay ông còn thức, ông đã nghe thấy tôi. Tôi đã giết Lương Bá Thịnh, và không ai được biết điều đó."
]
L["missionsText"] = [
"Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
"Khi bỏ phiếu, đa số mọi người tin rằng anh Thịnh chết sau lúc mất điện 22:50 (+2 điểm).",
"Giữ kín căn phòng của tôi: tro phong bì vàng trong lò sưởi nhỏ và chiếc khăn choàng rách dưới đáy tủ áo. Ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
]

# ---------- Hiền: vô tội, nghi phạm mồi ----------
H = ch["NV3"]; H.pop("culprit", None)
H["look"] = "Sơ mi kẻ, khoác áo len cardigan kem"
H["story"] = [
"Tôi là Đỗ Văn Hiền, sáu mươi mốt tuổi, bác sĩ. Cả vùng Đà Lạt này gọi tôi là \"ông bác sĩ hiền\", vừa theo tên, vừa theo tính. Hai mươi lăm năm tôi là bác sĩ riêng của nhà họ Lương. Tôi và Thịnh là bạn học từ thời còn đi chân đất. Vợ tôi mất đã lâu, tôi không có con, nên thằng Quân với tôi chẳng khác gì con ruột. Chính vì thế mà cái tội của tôi với nó mới nặng đến vậy.",
"Tháng 3 năm 1986, bà Ngân, mẹ thằng Quân, lên cơn hen nặng giữa đêm. Tối hôm đó tôi đã uống rượu. Tôi vẫn đến, vẫn tiêm, và tôi tiêm nhầm liều gấp mười. Chị ấy đi trước khi trời sáng. Tôi ký giấy chứng tử ghi nhồi máu cơ tim bằng chính bàn tay đã cầm ống tiêm. Thịnh biết hết. Anh ta không tố cáo tôi, anh ta giữ lấy nó. Mười năm nay, hễ Thịnh cần một chữ ký bác sĩ là tôi phải ký. Năm 1989, một công nhân phun thuốc tên Nguyễn Văn Bảy chết vì ngộ độc thuốc trừ sâu ở đồn điền, và tôi đã ký tờ giấy ghi \"sốt rét\". Toàn bộ chuyện năm 1986 Thịnh cất trong một phong bì màu xanh, khóa trong két sắt thư phòng.",
"Nếu sự thật lộ ra, ba mươi năm làm nghề của tôi sẽ chỉ còn lại một dòng: kẻ say rượu giết người rồi làm giấy tờ giả. Và thằng Quân, đứa duy nhất còn gọi tôi bằng hai tiếng \"chú Hiền\" bằng cả tấm lòng, sẽ biết người nó tin nhất đã giết mẹ nó. Đêm nay Thịnh chết, mà tôi lại là người có lý do lớn nhất để muốn anh ta im miệng. Nói ra chuyện phong bì xanh lúc này thì chẳng khác gì tự tròng dây vào cổ.",
"Trong bữa tối, Thịnh nói về \"những chuyện từ mười năm trước\" mà Quân phải được biết. Rồi anh ta ghé tai tôi: \"Mười giờ mười lăm qua thư phòng. Tôi có chuyện.\" Từ 20:30 đến 21:30 tôi ngồi đánh cờ với Quân ở phòng khách, trong chiếc áo len cardigan màu kem. Tôi không nhìn nổi ván cờ, thua nó hai ván. 21:30 tôi viện cớ mệt để lên phòng.",
"22:15 tôi rời phòng, đi cầu thang phụ xuống hành lang đông để không ai thấy. Trong thư phòng, Thịnh nói anh ta bị ung thư gan, sống không quá nửa năm, sáng mai sẽ nói hết chuyện năm 1986 với Quân và luật sư. Anh ta mở két, lấy phong bì xanh ra cho tôi xem rồi cất lại. Tôi van xin. Ông bác sĩ sáu mươi mốt tuổi quỳ xuống van xin. Thịnh chỉ nói: \"Mười năm rồi, tôi không giữ nổi nữa.\" 22:30, đồng hồ quả lắc đánh một tiếng báo mười rưỡi, anh ta bảo tôi về đi. Lúc tôi ra, anh ta còn sống, ngồi bên cốc trà gừng, mắt đỏ hoe. 22:32 tôi về tới phòng bằng cầu thang phụ.",
"Tôi ngồi trên giường, không thắp đèn, nghĩ xem sáng mai sẽ nhìn mặt thằng Quân thế nào. Khoảng 22:33 tôi nghe cửa phòng bà Lan, ngay đối diện, khẽ mở. Sàn gỗ kêu cót két theo bước chân đi về phía cầu thang phụ rồi xuống dưới. Tôi nhận ra mùi nước hoa hồng thoảng qua khe cửa. 22:50 điện tắt phụt, đúng lúc ấy có tiếng chân vội vã chạy lên từ cầu thang phụ, cửa phòng đối diện đóng sập lại. Rồi tôi nghe tiếng nước dội trong phòng tắm chung giữa hai phòng. Tôi chỉ nghĩ bà ấy xuống tìm chồng, hai vợ chồng lại cãi nhau.",
"22:52 tôi cầm đèn pin xuống phòng khách bằng cầu thang chính. 22:55 có tiếng vỡ ở phía thư phòng. 22:58 bà Lan cầm nến xuống, không còn khoác chiếc khăn choàng len kem bà quấn suốt bữa tối, người nồng mùi nước hoa. Rồi Tư vào, nói làm vỡ bình trước cửa thư phòng, gõ cửa không ai trả lời. Bà Lan gạt đi ngay: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" 23:00 Quân và cô Diệp xuống. Từ 23:05 bà Lan ngồi sát bên tôi cạnh lò sưởi, nói không ngớt, chưa bao giờ bà thân mật với tôi như thế. Hai lần bà hỏi tôi mấy giờ, rồi nhắc to cho cả phòng nghe: \"Mới 11 giờ 10\", rồi \"11 giờ 15 rồi đấy\".",
"23:30 cô Diệp hét lên. Tôi quỳ xuống bên người bạn của mình. Người còn hơi ấm dưới lớp áo dày, chiếc đồng hồ quả lắc dừng ở 23:15, và tôi đã nói theo nó: chết khoảng 15 đến 20 phút trước. Tôi ngửi thấy mùi thuốc an thần trong cốc trà gừng, mùi của chính thứ thuốc tôi kê cho bà Lan, và tôi nói to điều đó lên. Bây giờ nghĩ lại tôi mới thấy lạnh gáy: thư phòng lạnh như băng, lò sưởi đã tắt, mà đêm nay không ai nghe chuông 11 giờ. Lời khám của tôi có thể đã sai, và người đã dắt tôi đến cái giờ ấy là ai.",
"Trước mặt mọi người, câu chuyện của tôi phải là: \"21:30 tôi lên phòng đọc sách, không ra khỏi phòng cho đến khi mất điện, 22:52 thì xuống phòng khách. Tối nay tôi không hề vào thư phòng.\" Nếu tôi kể chuyện nghe thấy bà Lan, người ta sẽ hỏi vì sao giờ ấy tôi còn thức, còn ngồi dỏng tai, và rồi sẽ lần ra tôi đã ở trong thư phòng từ 22:15 đến 22:30. Cuốn sổ tay của Thịnh có thể ghi giờ hẹn tôi, và phong bì xanh vẫn nằm trong két. Tôi không giết Thịnh. Đêm nay tôi phải tìm ra ai đã làm, mà không để cái phong bì xanh bị mở ra trước mặt thằng Quân."
]
H["missionsText"] = [
"Bỏ phiếu trúng người thật sự đã giết Thịnh (+3 điểm).",
"Chuyện năm 1986 không bị lộ. Phong bì xanh vẫn nằm trong két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
"Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
]

# ---------- Diệp: không còn là đồng phạm ----------
D = ch["NV4"]; D.pop("accomplice", None)
st = D["story"]
i = next(k for k, p in enumerate(st) if p.startswith("Tôi ngồi trong phòng mình"))
st[i] = rep(st[i], "Tôi nghe giọng ông Thịnh, mệt mỏi: \"...Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\" Rồi một giọng đàn ông khác, trầm và nhỏ, tôi chỉ nghe được \"...anh Thịnh... xin anh...\".",
    "Tôi nghe giọng ông Thịnh, lạnh tanh: \"Em tưởng mấy viên thuốc ấy làm anh ngủ được à? Sáng mai luật sư sẽ đọc hết cho cả nhà nghe.\" Rồi một giọng thì thào, nhỏ đến mức tôi không nhận ra là ai, chỉ nghe được \"...anh Thịnh... xin anh...\".")
D["story"] = st[:i+2] + [
"23:00 tôi cầm đèn pin nhỏ xuống phòng khách. Mọi người đều ở đó. Bà Lan ngồi sát bên bác sĩ Hiền, nói luôn miệng, khác hẳn mọi ngày. Bà không còn khoác chiếc khăn choàng len kem lúc ăn tối, chỉ còn áo dài nhung, tóc rối, mùi nước hoa hồng nồng đến nhức đầu. Từ 23:10 đến 23:20 tôi đi lấy thêm nến. Chú Tư bảo nến dự trữ để trong tủ chăn khăn ở đầu cầu thang phụ tầng hai. Trên đường đi, tôi cởi chiếc áo len cardigan kem mẹ đan cho, vắt lên ghế trong phòng mình cho đỡ vướng. 23:20 tôi quay lại phòng khách với hai cây nến. 23:28 tôi nói sẽ mang nến cho ông chủ, thật ra là muốn biết ông đã ngủ say chưa. Cửa thư phòng không khóa. Ông nằm sấp cạnh két mở, đèn dầu trên bàn chưa thắp. Tôi chạm vào tay ông: đã lạnh. Tôi hét lên. Trong nửa phút trước khi mọi người chạy tới, tôi kịp liếc vào két: phong bì vàng đã mất, phong bì xanh và nâu vẫn còn. Phong bì của ba tôi nằm cách tay tôi một gang, và tôi đã không dám lấy.",
"Tôi không giết ông ta, dù bảy năm nay tôi đã mơ đến cái chết của ông ta không biết bao nhiêu lần. Câu nói tôi nghe lúc 22:35 cứ vang trong đầu: \"mấy viên thuốc ấy\". Nhưng nói ra thì tôi phải thú nhận mình đứng nghe trộm ngoài cửa, rồi người ta sẽ hỏi vì sao, và mọi chuyện sẽ dẫn đến tên thật của tôi. Đêm nay tôi phải cầm được phong bì nâu, không để ai biết tôi là con gái của ai, và nếu được, để kẻ giết người phải trả giá thay vì một người vô tội."
]
D["missionsText"] = [
"Bỏ phiếu trúng người thật sự đã giết ông Thịnh (+3 điểm).",
"Lấy được phong bì màu nâu trong két sắt thư phòng (danh sách công nhân ngộ độc năm 1989 và giấy chứng tử của ba tôi), và cuối ván nó đang nằm trong tay tôi (+2 điểm).",
"Giữ kín căn phòng của tôi: tấm ảnh ba tôi và giấy khai sinh ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
]

# ---------- Thẻ manh mối ----------
cards = copy.deepcopy(B["cards"])
def card(cid, **kw):
    for g in cards.values():
        for c in g:
            if c["id"] == cid: c.update(kw); return
    raise KeyError(cid)
card("V1-01", text=rep(next(c for c in cards["scene"] if c["id"]=="V1-01")["text"], "bên trong còn một phong bì vàng và một phong bì nâu", "bên trong còn một phong bì xanh và một phong bì nâu"),
     gm="Bị đánh từ phía sau, vết bên phải: người ra tay thuận tay phải. Quân thuận tay trái. Thứ bị lấy khỏi két là phong bì vàng (báo cáo thám tử về bà Lan).")
card("V1-04", gm="Có thuốc ngủ của Lan, nhưng ông Thịnh chỉ uống vài ngụm nên còn thức khi Lan quay lại lúc 22:34.")
card("V1-09", gm="Hung thủ rời hiện trường lên tầng 2. Tầng 2 có phòng Lan, Quân, Hiền.")
card("V1-14", gm="Lan bỏ thuốc ngủ vào trà gừng. Thuốc không giết ông Thịnh, nhưng cho thấy Lan muốn ông ngủ say để vào lấy phong bì vàng.")
card("T-01", text="Khi lật thi thể để đặt lên sofa, mọi người thấy bàn tay phải ông Thịnh nắm chặt một túm tua len màu kem, sợi dài, đứt ra từ mép một món đồ đan bằng len.",
     gm="Tua khăn choàng len kem của Lan. Người chơi dễ nghĩ đến áo len kem của Hiền hoặc Diệp, nhưng áo cardigan không có tua.")
card("T-03", gm="Lan mất gần hết. Bất ngờ cho Diệp và Tư.")
card("V2-01", text="Rơi khuất dưới gầm bàn. Trang cuối, nét bút máy: \"24/12. 22h15 — D. Phải nói cho xong, trước khi Quân nghe từ người khác.\"",
     gm="D là \"Doctor\", Hiền vào thư phòng 22:15 đến 22:30. Nhưng 22:35 ông Thịnh còn nói chuyện với người khác (lời Diệp), nên cuộc hẹn này không phải lúc án mạng. Thẻ mồi nghi Hiền.")
card("V2-03", title="Phong bì xanh", text="Ghi \"1986\". Giấy tờ viết tay của ông Thịnh: đêm 14/3/1986 bác sĩ Hiền say rượu, tiêm cho bà Ngân liều thuốc gấp mười, rồi ký giấy chứng tử ghi nhồi máu cơ tim. Kèm vỏ ống thuốc cũ.",
     gm="Bí mật của Hiền. Động cơ mạnh nhưng phong bì vẫn còn trong két: hung thủ không lấy nó.")
card("V2-07", gm="1 viên đêm qua, 2 viên tối nay. Lan muốn lấy lại phong bì vàng.")
card("V2-08", loc="Phòng Lan", title="Lò sưởi nhỏ và tủ áo",
     text="Trong lò sưởi nhỏ của phòng: tro giấy còn hơi ấm, một mảnh chưa cháy hết: \"...anh Khoa... phòng trà... khoảng 40 cây...\", cạnh đó là một góc phong bì màu vàng. Dưới đáy tủ áo, cuộn tròn sau mấy chiếc áo dài: chiếc khăn choàng len màu kem, mép khăn bị giật đứt mất một túm tua, một góc khăn có vết nâu sẫm như vừa lau thứ gì.",
     gm="Phong bì vàng bị lấy từ két đã được đốt ở đây. Tua khăn khớp T-01. Vết nâu là máu lau chặn giấy.")
card("V2-09", title="Phòng tắm chung", text="Giữa phòng bà Lan và phòng bác sĩ Hiền có một phòng tắm nhỏ dùng chung. Chậu sứ còn nước pha màu hồng nhạt chưa đổ. Chiếc khăn mặt trắng vắt trên thành chậu loang mấy vệt nâu, thoang thoảng mùi nước hoa hồng.",
     gm="Lan rửa tay sau 22:50. Mùi nước hoa hồng của Lan. Hiền nghe tiếng nước dội lúc ấy.")
card("V2-10", text="Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\". Đèn pin và đôi găng tay vải để sẵn. Trên lưng ghế vắt một chiếc áo len cardigan màu kem cỡ nhỏ, cúc sừng, đủ cúc, không có tua, khô và sạch.",
     gm="Diệp là con ông Bảy và định mở két. Áo len của Diệp không có tua, không liên quan T-01.")
card("V2-04", gm="Nối Hiền với chuyện 1989. Mồi nghi Hiền và Diệp.")
card("V2-12", gm="Củng cố lời khai của Hiền về tiếng bước chân từ phòng Lan lúc 22:33 và 22:50.")

# Phòng Hiền cần một thẻ: thay mảnh tro bằng áo len và thư dở
hroom = {"id": "V2-13", "star": False, "loc": "Phòng Hiền", "title": "Áo len và lá thư dở", "kind": "Hỗ trợ",
 "text": "Chiếc áo len cardigan màu kem cỡ lớn treo trên móc, đủ năm cúc sừng, không có tua, khô ráo, không một vết bẩn. Trên bàn có lá thư viết dở, nét chữ run: \"Quân, chú có lỗi với mẹ con. Chú không mong con tha thứ...\". Lò sưởi nhỏ nguội lạnh, không có tro mới.",
 "gm": "Hiền có tội với bà Ngân nhưng áo len nguyên vẹn, lò sưởi không đốt gì: không phải hung thủ."}
cards["r2"] = [c for c in cards["r2"]] + [hroom]

ballot = copy.deepcopy(B["ballot"]); ballot["culprit"]["answer"] = "NV2"; ballot["motive"]["answer"] = "affair"
scoring = copy.deepcopy(B["scoring"])
scoring["missions"]["NV2"] = [
 {"type": "notTopVoted", "who": "NV2", "pts": 5, "text": "Bà Lan không bị nhiều phiếu nhất"},
 {"type": "majority", "q": "time", "value": "after", "pts": 2, "text": "Đa số tin ông Thịnh chết sau 22:50"},
 {"type": "cardHidden", "card": "V2-08", "pts": 1, "text": "Giữ kín được tro phong bì vàng và chiếc khăn choàng"}]
scoring["missions"]["NV3"] = [
 {"type": "cardHidden", "card": "V2-03", "pts": 2, "text": "Giữ kín được phong bì xanh chuyện năm 1986"},
 {"type": "notTopVoted", "who": "NV3", "pts": 1, "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"}]
scoring["missions"]["NV4"] = [
 {"type": "holdsCard", "card": "V2-04", "pts": 2, "text": "Cuối ván đang giữ phong bì nâu"},
 {"type": "cardHidden", "card": "V2-10", "pts": 1, "text": "Giữ kín được ảnh ba và giấy khai sinh"}]

epi = {e["who"]: e for e in B["solution"]["epilogue"]}
solution = {
"summary": "Hung thủ là bà Hà Thu Lan. Bà đánh chết ông Thịnh lúc khoảng 22:40, không phải 23:15, rồi chỉnh đồng hồ quả lắc để tạo giờ chết giả vào lúc mình đang ngồi cạnh bác sĩ Hiền, nhằm cướp lại phong bì vàng: báo cáo thám tử về chuyện ngoại tình và 40 cây vàng.",
"chain": [
 ["Giờ 23:15 là giả", "Quả lắc bị chèn giấy, đồng hồ không đổ (V1-02). Đồng hồ chạy đúng và đánh chuông mỗi giờ (V1-13), nhưng lúc 23:00 cả nhà ngồi ở phòng khách mà không ai nghe chuông. Vậy đồng hồ đã dừng trước 23:00."],
 ["Ai được lợi từ giờ giả", "Chỉ Lan và Hiền có chứng cớ ngoại phạm chắc chắn lúc 23:15. Lan là người bám lấy Hiền, hỏi giờ rồi nói to hai lần. Hiền chỉ đọc giờ chết theo chiếc đồng hồ đã dừng."],
 ["Giờ chết thật 22:37 đến 22:50", "22:30 Hiền rời đi khi ông Thịnh còn sống (lời Hiền). 22:35 đến 22:37 ông Thịnh còn nói \"mấy viên thuốc ấy\" với một người thì thào (lời Diệp). Khoảng 22:40 có bóng người mảnh khoác đồ sáng màu đứng sau lưng ông (lời Quân). Đèn dầu chưa thắp (V1-03), 22:55 khe cửa tối và không ai trả lời (lời Tư). Cốc trà còn ba phần tư (V1-04) nên ông còn thức."],
 ["Loại trừ", "Diệp và Tư ở cùng nhau trong bếp 22:38 đến 22:47 (V1-16). Quân ở ngoài vườn, cửa sổ cài trong (V1-10), và thuận tay trái (V2-05). Hiền về phòng 22:32, áo len nguyên vẹn, không có tua, lò sưởi không đốt gì (V2-13). Phong bì xanh của Hiền còn trong két (V2-03): kẻ giết người lấy đi phong bì vàng, phong bì về chính mình."],
 ["Xác nhận Lan", "Túm tua len kem trong tay nạn nhân (T-01) khớp chiếc khăn choàng rách giấu trong tủ áo phòng Lan, cùng tro phong bì vàng trong lò sưởi (V2-08). Chậu nước hồng và khăn mặt có mùi nước hoa hồng ở phòng tắm chung (V2-09). Vết máu cầu thang phụ (V1-09) và tiếng bước chân từ phòng Lan lúc 22:33 và 22:50 (lời Hiền, V2-12). Lan xuống lúc 22:58 đã bỏ khăn choàng (lời Quân, Hiền, Diệp)."],
 ["Động cơ", "Báo cáo thám tử trong phong bì vàng: ngoại tình với anh Khoa, 40 cây vàng (V2-08, V2-07). Sáng mai luật sư sẽ nhận phong bì vàng (V1-06), di chúc mới gạch gần hết phần của Lan (T-03)."]
],
"epilogue": [
 epi["NV5"],
 {"who": "NV3", "say": "Bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Đêm ấy ông đã quỳ xuống van xin người bạn sắp chết. Ông rời thư phòng lúc mười giờ rưỡi, khi Thịnh vẫn còn sống. Và một giờ sau, ông nhìn chiếc đồng hồ đã chết, đọc lên một giờ chết sai, mà không biết mình đang làm chứng cho kẻ giết người.", "mood": "calm"},
 epi["NV1"],
 {"who": "NV4", "say": "Cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Cô vào nhà kẻ thù để tìm một tờ giấy. Nhưng ông Thịnh biết cô là ai từ lâu. Bản di chúc mới để lại cho cô một phần ba tài sản. Để chuộc lỗi.", "mood": "calm"},
 {"who": "NV2", "say": "Và bà Lan. Người tình ở Sài Gòn, bốn mươi cây vàng, và một gói thuốc ngủ trong cốc trà gừng. Nhưng ông Thịnh chỉ nhấp vài ngụm. Khi bà bước vào thư phòng để lấy lại phong bì vàng, ông vẫn còn thức, và đang chờ bà. Chiếc chặn giấy hình con nghê. Kim đồng hồ vặn tới mười một giờ mười lăm. Rồi bà ngồi xuống cạnh bác sĩ Hiền, và nói to giờ, hai lần. Kẻ giết người đã mượn chính miệng ông bác sĩ để đọc giờ chết giả.", "mood": "slow"}
],
"debrief": ["Đâu là manh mối bạn đã bỏ qua?", "Lời khai nào bạn giấu mà nếu nói ra sớm sẽ phá án nhanh hơn? (Thường là Hiền và Diệp: một người nghe thấy tiếng bước chân, một người nghe thấy câu nói về mấy viên thuốc.)"]
}
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chung import vip_extra
out = {"room": "HSVIP1", **vip_extra(), "imgOwn": ["T-01", "V2-08", "V2-09", "V2-13"], "characters": [ch[k] for k in ["NV1","NV2","NV3","NV4","NV5"]], "cards": cards, "ballot": ballot, "scoring": scoring, "solution": solution}
os.makedirs(os.path.join(ROOT, "tools/vu-an/bien-the"), exist_ok=True)
json.dump(out, open(os.path.join(ROOT, "tools/vu-an/bien-the/hoa-su-HSVIP1.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok")
