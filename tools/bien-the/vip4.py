# Biến thể HSVIP4: Quân là hung thủ. Bẫy cho người chơi cũ: "Quân thuận tay trái nên vô tội" và "Quân chỉ đứng ngoài cửa sổ".
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chung import *
ch = chars(); cs = cards(); E = epi()
V2 = json.load(open(os.path.join(ROOT, "tools/vu-an/bien-the/hoa-su-HSVIP2.json"), encoding="utf-8"))
v2c = {c["id"]: c for c in V2["characters"]}; v2card = {c["id"]: c for g in V2["cards"].values() for c in g}

# ---------- Quân: hung thủ ----------
Q = ch["NV1"]; Q["culprit"] = True
Q["story"] = [
"Tôi là Lương Minh Quân, ba mươi lăm tuổi, đứa con trai duy nhất của Lương Bá Thịnh. Người ta nhìn vào thì thấy một cậu ấm sắp thừa kế cả một đồn điền trà. Không ai thấy một thằng con lớn lên dưới cái bóng của người cha không bao giờ hài lòng, kể cả với bàn tay trái tôi dùng để cầm đũa. Ông từng trói tay trái tôi vào lưng ghế suốt một mùa hè để bắt tôi viết tay phải. Tôi vẫn ăn, vẫn hút thuốc, vẫn đeo đồng hồ như một thằng thuận tay trái, cho ông thấy ông chưa thắng. Nhưng mùa hè ấy đã dạy tôi một điều không ai trong nhà biết: tay phải của tôi cũng làm được mọi việc. Tôi viết tay phải đẹp hơn cả tay trái.",
"Mẹ tôi, bà Ngân, mất tháng 3 năm 1986, năm tôi hai mươi lăm tuổi. Giấy chứng tử ghi nhồi máu cơ tim, do chú Hiền ký. Chú Hiền là bạn thân của cha, cũng là người lớn duy nhất trong nhà này từng ngồi nghe tôi nói. Mẹ mất chưa đầy hai năm, cha cưới bà Lan, một ca sĩ phòng trà chỉ hơn tôi bảy tuổi. Chú Tư, người quản gia, là người đã nuôi tôi từ lúc còn đỏ hỏn. Còn cô thư ký Diệp mới vào làm tám tháng thì kín như bưng.",
"Tôi nợ Hai Sẹo, chủ sòng ở Sài Gòn, sáu mươi cây vàng. Tháng trước, đường cùng, tôi giả chữ ký của cha trên giấy ủy quyền bán hai mươi héc-ta đất trà ở Cầu Đất. Tôi tập ký tên ông bằng tay phải cả trăm lần cho đến khi nét chữ giống hệt. Người mua đã đặt cọc ba mươi cây, tôi đem trả bớt nợ. Ngày 26 họ lên xem đất. Nếu cha biết, ông sẽ gọi công an, và tôi sẽ đi tù.",
"Bữa tối nay cha gõ ly và tuyên bố mai lập di chúc mới, nói trong nhà có kẻ phản bội. Ăn xong, 20:30 đến 21:30 tôi đánh cờ với chú Hiền ở phòng khách, chú mặc áo len màu kem, đi cờ lơ đễnh, thua tôi hai ván. 21:45 tôi vào thư phòng xin cha ba mươi cây vàng. Cha đập bàn: \"Mày sẽ không có một xu! Mày tưởng tao không biết chuyện Cầu Đất à? Sáng mai luật sư lên, tao cho mày biết thế nào là tù.\" Lúc ông quay lưng, tôi nhét cây bút máy Parker vàng của ông vào túi. 21:55 tôi đóng sầm cửa đi ra. Về phòng khách, tôi thấy bà Lan bưng cốc trà gừng đi về phía thư phòng lúc chuông điểm 10 giờ, 22:10 bà quay ra.",
"22:25 tôi lẻn ra bằng cửa sau bếp, đội mưa ra cổng sau. Tay chân của Hai Sẹo đợi ở đó. Tôi đưa hắn cây bút, van xin khất đến Tết. Hắn cười, nắm bàn tay trái của tôi bẻ ngược hai ngón, rồi ghé tai: \"Sáng 25 không có mười cây thì lần sau là cái cổ.\" Hắn nổ xe máy đi lúc 22:35. Tay trái tôi sưng vù, đau đến mờ mắt.",
"Trên đường về, khoảng 22:38 đến 22:41, tôi đứng dưới cửa sổ thư phòng. Qua khe rèm, tôi thấy cha mở két sắt, và ngay sau lưng ông là chú Hiền trong chiếc áo len kem. Trong két, ngoài mấy cái phong bì, có một túi vải đỏ tôi biết rõ: túi vàng của cha. Mười cây, có khi hơn. 22:45 tôi vào bếp bằng cửa sau, ướt sũng, giày bê bết bùn. Chú Tư và cô Diệp đang ngồi đó. Tôi xin chú Tư đừng nói với ai, giấu bàn tay trái trong túi áo khoác. 22:47 tôi nói lên lầu.",
"Tôi không lên lầu. Tôi đi qua phòng ăn, phòng khách vắng tanh, nép vào góc tủ kính ở hành lang đông. 22:48 cửa thư phòng mở, chú Hiền đi ra, mặt như người chết, lên cầu thang phụ. Tôi bước vào. Cha ngồi gục ở bàn, cốc trà gừng đã vơi gần hết, mắt lờ đờ. Tôi xin mười cây, lần cuối. Ông cười khẩy: \"Không. Sáng mai mày nói với công an.\" Rồi ông chống tay đứng dậy, đi tới két, cúi xuống như để lấy ra thứ gì đó cho tôi xem. Tay trái tôi không nắm nổi. Tay phải tôi cầm chiếc chặn giấy bằng đồng hình con nghê trên bàn. Khoảng 22:49, tôi đánh vào sau đầu ông, phía bên phải. Ông ngã xuống, bàn tay quờ trúng vạt áo khoác của tôi, giật đứt một chiếc cúc.",
"22:50 điện tắt phụt. Tôi đứng trong bóng tối với xác cha. Tôi bật chiếc bật lửa, lấy túi vàng đỏ trong két, để két mở. Tôi lau chặn giấy bằng vạt áo rồi ném xuống gầm bàn. Rồi tôi nhìn chiếc đồng hồ quả lắc. Mất điện thế này, thế nào cả nhà cũng sẽ kéo nhau ra phòng khách ngồi chờ, và tôi sẽ ngồi giữa họ. Tôi vặn kim tới 23:15, lấy một tờ giấy nháp trong sọt rác chèn cho quả lắc đứng yên. Tôi không tìm được chiếc cúc trong bóng tối.",
"22:51 tôi ra hành lang, đi cầu thang phụ lên lầu vì sợ gặp người ở cầu thang chính. Tay còn dính máu, giày còn ướt bùn. Về phòng, tôi nhét túi vàng vào ống đôi ủng cao su, đôi giày bùn vào gầm giường, rửa tay, lấy khăn tay quấn hai ngón tay trái, thay quần áo. 22:55 dưới nhà có tiếng đồ vỡ rất lớn. Tôi xuống phòng khách lúc 23:00. Chú Hiền ngồi đó, vẫn áo len kem. Bà Lan, chú Tư và cô Diệp cũng có mặt. Chú Tư nói lỡ tay làm vỡ bình trước cửa thư phòng. Bà Lan vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\"",
"Rồi 23:05, bà Lan nhờ tôi ra nhà xe nổ máy phát điện. Tôi không có cách nào từ chối mà không gây nghi ngờ. Tôi ở đó một mình đến 23:25, máy hết dầu, không nổ. Lúc 23:15, cái giờ tôi đã dựng cho chính mình, tôi đang đứng một mình trong nhà xe tối om. Tôi quay lại phòng khách được vài phút thì nghe cô Diệp hét lên.",
"Trước mặt mọi người, câu chuyện của tôi phải là: \"22:47 tôi lên phòng bằng cầu thang chính, thay quần áo, 23:00 xuống phòng khách.\" Tay trái tôi sẽ nói là trượt ngã ngoài vườn. Tôi là thằng thuận tay trái, ai cũng biết, và vết thương của cha nằm bên phải. Nếu cần, tôi sẽ kể chuyện đứng dưới cửa sổ lúc 22:40 và nhìn thấy chú Hiền đứng sau lưng cha. Chú Hiền đã ký giấy chứng tử cho mẹ tôi, chú có lý do của chú. Nhưng tôi biết còn những kẽ hở: chiếc cúc áo khoác rơi đâu đó trong thư phòng, vết bùn đỏ từ giày tôi, vệt máu trên tay vịn cầu thang phụ, túi vàng trong ống ủng, và xấp giấy tập ký tên cha bằng tay phải trong ngăn kéo phòng tôi. Tôi đã giết cha mình. Đêm nay không ai được biết."
]
Q["missionsText"] = [
"Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
"Khi bỏ phiếu, đa số mọi người tin rằng cha tôi chết sau lúc mất điện 22:50 (+2 điểm).",
"Giữ kín phòng tôi: giấy ủy quyền giả, xấp giấy tập ký và túi vàng trong ống ủng. Ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
]

# ---------- Lan: bản VIP2, đổi tiếng bước chân lúc mất điện ----------
ch["NV2"] = copy.deepcopy(v2c["NV2"])
edit_story(ch["NV2"], [
 ("22:50 điện vụt tắt. Đúng lúc ấy tôi nghe tiếng chân vội vã đi lên từ cầu thang phụ, rồi cánh cửa phòng đối diện đóng lại. Tôi ngồi yên trong bóng tối, lần mò tìm diêm. Khoảng 22:54 cửa phòng đối diện lại mở,",
  "22:48 tôi nghe tiếng chân ông Hiền đi lên từ cầu thang phụ, cánh cửa phòng đối diện đóng lại. 22:50 điện vụt tắt. Chừng một phút sau lại có tiếng chân lên cầu thang phụ, lần này nặng và vội, đế giày ướt kêu chèm chẹp trên sàn gỗ, đi thẳng qua cửa phòng tôi về phía cuối hành lang, nơi có phòng Quân. Tôi ngồi yên trong bóng tối, lần mò tìm diêm. Khoảng 22:54 cửa phòng đối diện lại mở,"),
])

# ---------- Hiền: bản VIP2, thêm tiếng giày ướt và bàn tay Quân ----------
ch["NV3"] = copy.deepcopy(v2c["NV3"])
edit_story(ch["NV3"], [
 ("Tôi lên cầu thang phụ, vừa về tới phòng thì 22:50 điện tắt.",
  "Ra tới hành lang, tôi nghe trong góc tối cạnh tủ kính có tiếng sột soạt, như tiếng áo dạ ướt cọ vào gỗ, và mùi thuốc lá Jet. Tôi không dám quay lại nhìn. Tôi lên cầu thang phụ, vừa về tới phòng thì 22:50 điện tắt."),
 ("Rồi tôi thấy két sắt mở hé.",
  "Lúc mọi người xúm lại, tôi thấy Quân giấu bàn tay trái quấn khăn tay; hai ngón tay sưng tím, là vết bẻ, không phải vết ngã. Rồi tôi thấy két sắt mở hé."),
])

# ---------- Diệp ----------
D = ch["NV4"]; D.pop("accomplice", None)
i = next(k for k, p in enumerate(D["story"]) if p.startswith("23:00 tôi cầm đèn pin"))
D["story"] = D["story"][:i] + [
"23:00 tôi cầm đèn pin nhỏ xuống phòng khách. Mọi người đều ở đó, bác sĩ Hiền mặc áo len kem ngồi lặng bên lò sưởi. Cậu Quân xuống sau tôi một chút, tóc còn ướt, đã thay quần áo, tay trái nhét sâu trong túi quần. Lúc ở bếp 22:47 cậu nói lên lầu, vậy mà mười ba phút sau tóc cậu vẫn nhỏ nước. Từ 23:10 đến 23:20 tôi đi lấy thêm nến ở tủ chăn khăn đầu cầu thang phụ tầng hai, tiện ghé phòng cởi áo len vắt lên ghế. Trên tay vịn cầu thang phụ, đèn pin của tôi lia qua một vệt gì sẫm màu, tôi không để ý. 23:28 tôi nói sẽ mang nến cho ông chủ, thật ra là muốn biết ông đã ngủ say chưa. Cửa thư phòng không khóa. Ông nằm sấp cạnh két mở, đèn dầu chưa thắp. Tôi chạm vào tay ông: đã lạnh. Tôi hét lên. Trong nửa phút trước khi mọi người chạy tới, tôi kịp liếc vào két: phong bì xanh, vàng và nâu vẫn còn đủ, chỉ có một khoảng trống ở ngăn trên, vài sợi chỉ đỏ vương lại. Phong bì của ba tôi nằm cách tay tôi một gang, và tôi đã không dám lấy.",
"Tôi không giết ông ta, dù bảy năm nay tôi đã mơ đến cái chết của ông ta không biết bao nhiêu lần. Nói ra chuyện đứng nghe trộm lúc 22:35 thì tôi phải giải thích vì sao, và mọi chuyện sẽ dẫn đến tên thật của tôi. Đêm nay tôi phải cầm được phong bì nâu, không để ai biết tôi là con gái của ai, và nếu được, để kẻ giết người phải trả giá thay vì một người vô tội."
]
D["missionsText"] = v2c["NV4"]["missionsText"]

# ---------- Tư ----------
edit_story(ch["NV5"], [
 ("22:52 tôi thắp nến, lên hành lang đông, lấy cái bình trong tủ kính.",
  "22:52 tôi thắp nến, lên hành lang đông, lấy cái bình trong tủ kính. Dưới ánh nến tôi thấy trên sàn đá có mấy vệt bùn đỏ còn ướt, đi từ góc tủ kính tới cửa thư phòng rồi về phía cầu thang phụ. Cả nhà tối nay chỉ có một người đi ngoài mưa về. Tôi lấy vạt áo chùi đi, chẳng kịp nghĩ vì sao."),
 ("Bác sĩ Hiền mặc áo gi-lê ngồi đó cùng bà Lan.", "Bác sĩ Hiền ngồi đó với cây đèn pin, vẫn áo len kem, rồi bà Lan cầm nến xuống."),
 ("23:00 cậu Quân và cô Diệp xuống.", "23:00 cậu Quân và cô Diệp xuống. Cậu Quân giấu tay trái trong túi, nhăn mặt mỗi khi cử động."),
])

# ---------- Thẻ ----------
card(cs, "V1-01", text=rep(get(cs, "V1-01")["text"], "Két sắt mở hé, bên trong còn một phong bì vàng và một phong bì nâu; ngăn trên có một vệt sạch bụi hình chữ nhật cỡ một phong bì, như vừa có thứ bị lấy đi.",
  "Két sắt mở hé, bên trong còn đủ ba phong bì xanh, vàng và nâu; ngăn trên có một vệt sạch bụi hình vuông cỡ một bàn tay, vương vài sợi chỉ đỏ, như vừa có một cái túi vải bị lấy đi."),
  gm="Bị đánh từ phía sau, vết bên phải: người ra tay dùng tay phải. Thứ bị lấy là túi vàng (tìm thấy ở phòng Quân). Không ai lấy phong bì bí mật.")
card(cs, "V1-04", text="Cốc trà gừng mật ong chỉ còn chừng một phần tư. Đáy có cặn bột trắng, mùi đắng của thuốc.", gm="Ông Thịnh uống gần hết thuốc ngủ của Lan nên lờ đờ, không chống cự được.")
card(cs, "V1-09", text="Trên tay vịn cầu thang phụ (nối hành lang đông với tầng 2), ngang tầm tay có một vệt nâu đỏ nhỏ đã khô. Mấy bậc dưới cùng có vệt bùn đỏ, như ai đó đi giày ướt bước lên.",
  gm="Hung thủ rời hiện trường lên tầng 2 bằng cầu thang phụ, giày dính bùn vườn. Tối nay chỉ Quân đi ngoài mưa.")
card(cs, "V1-10", gm="Của Quân lúc 22:38 đứng nhìn qua khe rèm. Cửa sổ cài trong: Quân không vào từ vườn, nhưng có thể vào bằng cửa sau bếp và hành lang. Người chơi cũ sẽ loại Quân ở đây: bẫy.")
cs["r1"].append({"id": "V1-17", "star": False, "loc": "Thư phòng", "title": "Thảm cạnh két", "kind": "Then chốt",
  "text": "Trên tấm thảm cạnh két sắt có mấy vệt bùn đỏ còn ẩm, in nửa đế giày nam cỡ lớn, mũi giày hướng về phía két. Cạnh đó là một đầu lọc thuốc lá Jet bị giẫm bẹp.",
  "gm": "Người đi giày bùn từ vườn đã vào thư phòng, đứng ngay sau lưng nạn nhân. Bùn đỏ giống dấu giày dưới cửa sổ (V1-10)."})
card(cs, "T-01", text="Khi lật thi thể để đặt lên sofa, mọi người thấy dưới ngực ông Thịnh một chiếc cúc áo bằng sừng màu nâu sẫm, loại 4 lỗ, to bằng đốt ngón tay cái, còn vướng mấy sợi dạ nâu ẩm. Tay phải ông nắm chặt.",
  gm="Cúc áo khoác dạ nâu của Quân. Người chơi cũ nhớ chiếc cúc 2 lỗ của bản trước sẽ nghĩ đến áo len, nhưng đây là cúc 4 lỗ, sợi dạ.")
card(cs, "V2-01", gm="D là \"Doctor\". Hiền ở thư phòng 22:30 đến 22:48. Mồi nghi Hiền.")
card(cs, "V2-05", text="Dưới gầm giường: đôi giày da cỡ 42 ướt sũng, đế bám bùn đỏ. Áo khoác dạ nâu treo trên ghế, ướt, thiếu chiếc cúc thứ hai (cúc sừng 4 lỗ, chỉ còn sợi chỉ đứt). Đồng hồ đeo tay trên bàn, dây mòn theo kiểu đeo tay phải. Trong chậu rửa: nước hồng nhạt và một chiếc khăn tay vò nhàu dính máu.",
  gm="Cúc 4 lỗ khớp T-01. Bùn khớp V1-09, V1-17. Đeo đồng hồ tay phải: Quân thuận tay trái, nhưng xem V2-06.", kind="Then chốt")
card(cs, "V2-06", text="Giấy ủy quyền bán 20 ha đất ở Cầu Đất ngày 10/12/1996, ký tên Lương Bá Thịnh. Kèm mảnh giấy: \"Hai Sẹo: 60 cây. Hạn cuối Tết.\" Trong ngăn kéo có xấp giấy tập ký tên \"Lương Bá Thịnh\" hàng trăm lần, nét nghiêng phải đều tay, mực không nhòe một chữ. Nhét trong ống đôi ủng cao su ở góc phòng: một túi vải đỏ đựng 10 cây vàng.",
  gm="Người thuận tay trái viết thường quệt nhòe mực; xấp giấy này viết bằng tay phải rất thạo: Quân dùng được tay phải. Túi vàng bị lấy từ két (V1-01).")
card(cs, "V2-08", **{k: v2card["V2-08"][k] for k in ("loc", "title", "text", "gm")})
card(cs, "V2-09", drop=True)
card(cs, "V2-10", text=v2card["V2-10"]["text"], gm=v2card["V2-10"]["gm"])
card(cs, "V2-12", gm="Củng cố lời khai của Lan: Hiền lên lúc 22:48, rồi một người giày ướt lên cầu thang phụ lúc 22:51 đi về phía phòng Quân.")
cs["r2"].append(v2card["V2-14"])

ballot = copy.deepcopy(B["ballot"]); ballot["culprit"]["answer"] = "NV1"
ballot["motive"]["options"][1]["text"] = "Lấy vàng trả nợ, che giấu chữ ký giả trước khi di chúc mới được lập"; ballot["motive"]["answer"] = "money"
sc = copy.deepcopy(B["scoring"]); M = sc["missions"]
M["NV1"] = [{"type": "notTopVoted", "who": "NV1", "pts": 5, "text": "Quân không bị nhiều phiếu nhất"}, {"type": "majority", "q": "time", "value": "after", "pts": 2, "text": "Đa số tin ông Thịnh chết sau 22:50"}, {"type": "cardHidden", "card": "V2-06", "pts": 1, "text": "Giữ kín được giấy ủy quyền, giấy tập ký và túi vàng"}]
M["NV3"] = V2["scoring"]["missions"]["NV3"]; M["NV4"] = V2["scoring"]["missions"]["NV4"]

solution = {
"summary": "Hung thủ là Lương Minh Quân. Ông Thịnh chết lúc khoảng 22:49, ngay trước khi mất điện. Quân vào thư phòng ngay sau khi bác sĩ Hiền rời đi, xin vàng trả nợ không được, sợ bị tố chuyện giả chữ ký, nên dùng tay phải đánh chết cha rồi dựng giờ giả 23:15, tin rằng lúc đó mình sẽ ngồi giữa cả nhà.",
"chain": [
 ["Giờ 23:15 là giả", "Quả lắc bị chèn giấy (V1-02), không ai nghe chuông 23:00 (V1-13): ông Thịnh chết trước 23:00. Đèn dầu chưa thắp (V1-03): chết trước 22:50."],
 ["Bẫy của người chơi cũ", "Giờ giả thường để tạo chứng cớ cho người ngồi trước mặt cả nhà lúc 23:15. Lần này kẻ dựng giờ đã tính sai: 23:05 bà Lan bất ngờ nhờ Quân ra nhà xe. Đừng vì Quân không có chứng cớ lúc 23:15 mà loại Quân."],
 ["Quân không chỉ đứng ngoài cửa sổ", "Cửa sổ cài trong (V1-10), nhưng bùn đỏ in trên thảm cạnh két (V1-17) và trên cầu thang phụ (V1-09). 22:47 Quân nói lên lầu, nhưng 22:51 mới có tiếng giày ướt lên cầu thang phụ về phía phòng Quân (lời Lan, V2-12); Hiền ngửi thấy thuốc Jet ở góc tủ kính lúc 22:48; Tư thấy vệt bùn ở hành lang lúc 22:52."],
 ["Tay trái, tay phải", "Vết thương bên phải, Quân đeo đồng hồ tay phải như người thuận tay trái (V2-05). Nhưng xấp giấy tập ký viết tay phải không nhòe mực (V2-06) cho thấy Quân dùng tay phải rất thạo, và đêm ấy hai ngón tay trái của Quân bị bẻ (lời Hiền)."],
 ["Xác nhận Quân", "Cúc 4 lỗ và sợi dạ nâu trong tay nạn nhân (T-01) khớp áo khoác thiếu cúc của Quân (V2-05). Túi vàng bị lấy khỏi két (V1-01) nằm trong ống ủng phòng Quân (V2-06). Khăn tay dính máu trong chậu (V2-05)."],
 ["Động cơ", "Nợ Hai Sẹo 60 cây, hạn sáng 25 (V2-06), chữ ký giả sắp bị đưa ra công an, \"14:00 Gọi Cầu Đất\" (V1-06)."]
],
"epilogue": [
 E["NV5"], E["NV2"],
 V2["solution"]["epilogue"][0],
 V2["solution"]["epilogue"][3],
 {"who": "NV1", "say": "Và Quân. Mùa hè năm ấy, cha trói tay trái anh vào lưng ghế, và anh học được cách dùng tay phải. Đêm Giáng sinh, tay chân của Hai Sẹo bẻ ngược hai ngón tay trái của anh ở cổng sau. Anh đứng dưới cửa sổ, nhìn thấy túi vàng trong két. Mười phút sau, anh đi đôi giày đầy bùn vào thư phòng, xin cha lần cuối. Chiếc chặn giấy hình con nghê, cầm bằng bàn tay mà cha anh đã dạy. Anh vặn kim tới mười một giờ mười lăm, tin rằng lúc ấy mình sẽ ngồi giữa cả nhà. Nhưng mười một giờ năm phút, bà Lan nhờ anh ra nhà xe.", "mood": "slow"}
],
"debrief": ["Bạn đã loại Quân ở bước nào? Vì tay trái, hay vì cửa sổ?", "Ai nghe thấy tiếng giày ướt mà không nói ra?"]
}
save("HSVIP4", dict(vip_extra(), **{"imgOwn": ["V1-04", "T-01", "V2-05", "V2-06", "V2-08", "V2-10"], "characters": [ch[k] for k in ["NV1","NV2","NV3","NV4","NV5"]], "cards": cs, "ballot": ballot, "scoring": sc, "solution": solution}))
