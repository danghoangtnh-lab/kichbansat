# Bản riêng cho cả 4 phòng VIP (HSVIP1-4): chú Tư là hung thủ. Bẫy cho người chơi cũ: ông Thịnh chết SAU 22:50; lời khai và sổ đồng hồ của Tư dẫn sai.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chung import *
ch = chars(); cs = cards(); E = epi()

# ---------- Quân ----------
edit_story(ch["NV1"], [("Chú Hiền đã ngồi đó, nhưng chú đã thay sang áo gi-lê xám.", "Chú Hiền đã ngồi đó, vẫn chiếc áo len kem, mặt trắng bệch như vừa ốm dậy."),
 ("22:47 tôi lên phòng bằng cầu thang chính, thay quần áo, nhét đôi giày dưới gầm giường. 22:50 điện tắt phụt.",
  "22:47 tôi lên phòng bằng cầu thang chính, thay quần áo, nhét đôi giày dưới gầm giường. 22:50 điện tắt phụt. Tôi đứng sau rèm cửa sổ phòng mình nhìn xuống vườn, sợ xe máy của Hai Sẹo còn lởn vởn ngoài cổng. Cả khu vườn tối đen, chỉ có một ô sáng duy nhất: cửa sổ thư phòng ở cánh đông, khoảng 22:51 bỗng sáng lên thứ ánh vàng của đèn dầu sau khe rèm. Rồi có thêm một đốm sáng nhỏ lay lắt di chuyển, như ai đó cầm nến đi vào. Khoảng 22:54 thì cả ô cửa tối sập, cùng một lúc."),
 ("Tôi không giết cha. Tôi hận ông, nhưng tôi không giết ông.",
  "Tôi không giết cha. Tôi hận ông, nhưng tôi không giết ông. Và tôi biết một điều không ai biết: sau khi mất điện, thư phòng vẫn còn sáng, và có người cầm nến vào đó. Nhưng nói ra thì phải giải thích vì sao tôi đứng canh cổng sau lúc nửa đêm."),
])
ch["NV1"]["missionsText"] = ["Bỏ phiếu trúng người thật sự đã giết ba tôi (+3 điểm).", ch["NV1"]["missionsText"][1],
 "Tìm ra sự thật về ánh sáng trong thư phòng: khi bỏ phiếu, đa số mọi người tin rằng ba tôi chết sau lúc mất điện 22:50 (+1 điểm)."]

# ---------- Lan ----------
edit_story(ch["NV2"], [
 ("Tôi lên phòng ngồi chờ trong bóng tối, tai dỏng từng tiếng động.", "Tôi lên phòng, căn phòng nằm ngay trên thư phòng, ngồi chờ trong bóng tối, tai dỏng từng tiếng động dưới sàn."),
 ("Giờ đây tôi phải chứng minh điều đó mà không để cái phong bì vàng bị mở ra trước mặt mọi người.", "Còn tiếng thịch lúc 22:53, nói ra thì phải giải thích vì sao giờ ấy tôi còn thức, ngồi dỏng tai chờ chồng ngủ say. Phong bì vàng vẫn nằm trong két. Đêm nay, trước khi luật sư đến, tôi phải lấy được nó về tay mình."),
 ("rồi cánh cửa phòng đối diện đóng lại. Năm phút sau dưới nhà có tiếng đồ vỡ rất lớn.",
  "rồi cánh cửa phòng đối diện đóng lại. Tôi ngồi yên trong bóng tối, lần mò tìm diêm. Khoảng 22:54 cửa phòng đối diện lại mở, bước chân ông Hiền đi về phía cầu thang chính, có ánh đèn pin lia qua khe cửa phòng tôi. Một phút sau dưới nhà có tiếng đồ vỡ rất lớn."),
 ("Bác sĩ Hiền đã ngồi đó với cây đèn pin, mặc áo gi-lê xám. Tôi để ý vì lúc ăn tối ông mặc áo len màu kem.", "Bác sĩ Hiền đã ngồi đó với cây đèn pin, vẫn chiếc áo len kem lúc ăn tối, mặt trắng bệch."),
 ("Từ 23:05 đến 23:30 bác sĩ Hiền ngồi cạnh tôi bên lò sưởi, nói chuyện không ngừng, không rời tôi nửa bước. Hai lần ông nhìn đồng hồ đeo tay rồi nói to: \"Mới 11 giờ 10\", rồi \"11 giờ 15 rồi đấy\". Lúc ấy tôi chỉ thấy phiền.",
  "Từ 23:05 đến 23:30 bác sĩ Hiền ngồi lặng bên lò sưởi cạnh tôi, cứ nhìn đồng hồ đeo tay rồi thở dài như người chờ một bản án. Ông ngồi đó thì tôi không dám đứng dậy."),
])

edit_story(ch["NV2"], [("Tôi ngồi yên trong bóng tối, lần mò tìm diêm.", "Tôi ngồi yên trong bóng tối, lần mò tìm diêm. Khoảng 22:53, ngay dưới sàn phòng tôi, chỗ thư phòng, vang lên một tiếng thịch nặng nề, như một bao tải đổ xuống, rồi im bặt. Tôi nín thở. Tôi tự nhủ chắc anh Thịnh ngủ gục làm đổ cái ghế.")])

# ---------- Hiền: vô tội, người cuối cùng thấy ông Thịnh trước mất điện ----------
H = ch["NV3"]; H.pop("culprit", None)
H["story"] = H["story"][:4] + [
"22:25 tôi rời phòng, đi cầu thang phụ xuống hành lang đông để không ai thấy. 22:30 tôi bước vào thư phòng, đúng lúc đồng hồ quả lắc đánh một tiếng báo mười rưỡi. Thịnh nói anh ta bị ung thư gan, sống không quá nửa năm, sáng mai sẽ nói hết chuyện năm 1986 và năm 1989 với Quân và luật sư. Khoảng 22:40 anh ta mở két, lấy phong bì xanh ra đặt trước mặt tôi, rồi cúi xuống cất lại và khóa két. Tôi van xin. Ông bác sĩ sáu mươi mốt tuổi quỳ xuống van xin. Thịnh chỉ nói: \"Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\"",
"Anh ta vừa nói vừa uống cạn cốc trà gừng bà Lan mang vào, rồi ngáp dài, ngả người vào ghế bành, mí mắt sụp xuống. Tôi là bác sĩ, tôi biết vị đắng ấy: thuốc an thần tôi kê cho bà Lan. Tôi không nói gì. 22:48 Thịnh phẩy tay bảo tôi về. Lúc tôi ra, anh ta còn sống, ngồi gà gật trong ghế, két đã khóa, đèn điện còn sáng. Tôi lên cầu thang phụ, vừa về tới phòng thì 22:50 điện tắt.",
"Tôi ngồi trong bóng tối mấy phút, nghe bên phòng bà Lan có tiếng đi lại, tiếng lục lọi. 22:54 tôi cầm đèn pin đi xuống bằng cầu thang chính. Tới chiếu nghỉ thì 22:55 có tiếng vỡ rất lớn ở phía thư phòng, rồi tiếng gõ cửa và giọng Tư gọi to \"Ông ơi, con lỡ tay làm vỡ bình\", to đến mức tôi nghĩ cả nhà đều nghe. Tôi ngồi xuống phòng khách. 22:58 bà Lan cầm nến xuống, rồi Tư vào, nói gõ cửa không ai trả lời. Bà Lan gạt đi: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Tôi gật đầu theo. Tôi vừa thấy Thịnh gà gật trong ghế, tôi tin anh ta ngủ thật. 23:00 Quân và cô Diệp xuống. Từ 23:05 tôi ngồi bên lò sưởi cạnh bà Lan, không nói nổi câu nào, cứ nhìn đồng hồ đeo tay mà đếm từng giờ đến sáng.",
"23:30 cô Diệp hét lên. Tôi quỳ xuống bên người bạn của mình. Người còn ấm, đồng hồ quả lắc dừng ở 23:15, và tôi nói theo nó: chết khoảng 15 đến 20 phút trước. Tôi ngửi thấy mùi thuốc an thần trong đáy cốc trà gừng và nói to điều đó lên. Rồi tôi thấy két sắt mở hé. Chưa đầy mười phút trước khi mất điện, chính mắt tôi nhìn Thịnh khóa nó lại. Có ai đó đã vào đây sau tôi, khi anh ta còn sống.",
"Trước mặt mọi người, câu chuyện của tôi phải là: \"21:30 tôi lên phòng đọc sách, không ra khỏi phòng cho đến khi mất điện, 22:54 thì xuống phòng khách. Tối nay tôi không hề vào thư phòng.\" Vì tôi biết: tôi là người cuối cùng ở cùng Thịnh trước khi mất điện, tôi có lý do lớn nhất trên đời để muốn anh ta im miệng, và nếu có ai nhìn thấy tôi qua cửa sổ, tôi sẽ là người đầu tiên bị treo cổ. Phong bì xanh vẫn nằm trong két. Tôi không giết Thịnh. Đêm nay tôi phải tìm ra ai đã làm, mà không để cái phong bì xanh bị mở ra trước mặt thằng Quân."
]
H["missionsText"] = [
"Bỏ phiếu trúng người thật sự đã giết Thịnh (+3 điểm).",
"Chuyện năm 1986 không bị lộ. Phong bì xanh vẫn nằm trong két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
"Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
]

# ---------- Diệp: không còn là đồng phạm ----------
D = ch["NV4"]; D.pop("accomplice", None)
i = next(k for k, p in enumerate(D["story"]) if p.startswith("23:00 tôi cầm đèn pin"))
D["story"] = D["story"][:i] + [
"23:00 tôi cầm đèn pin nhỏ xuống phòng khách. Mọi người đều ở đó, bác sĩ Hiền mặc áo len kem ngồi lặng bên lò sưởi, chú Tư đứng ở góc, đôi tay giấu sau lưng, ống tay áo đen sẫm hơn thường lệ như bị ướt. Từ 23:10 đến 23:20 tôi đi lấy thêm nến ở tủ chăn khăn đầu cầu thang phụ tầng hai, tiện ghé phòng cởi chiếc áo len cardigan kem vắt lên ghế. 23:20 tôi quay lại. 23:28 tôi nói sẽ mang nến cho ông chủ, thật ra là muốn biết ông đã ngủ say chưa. Cửa thư phòng không khóa. Phòng tối, mùi dầu hỏa và mùi bấc cháy còn nồng, như ngọn đèn vừa bị thổi tắt chưa lâu. Lạ, vì lúc 22:55 chú Tư bảo khe cửa tối om. Ông nằm sấp cạnh két mở. Tôi chạm vào tay ông, đã nguội. Tôi hét lên. Trong nửa phút trước khi mọi người chạy tới, tôi kịp liếc vào két: phong bì xanh, vàng và nâu vẫn còn đủ, chỉ ngăn trên có một khoảng trống như vừa có tờ giấy bị lấy ra. Phong bì của ba tôi nằm cách tay tôi một gang, và tôi đã không dám lấy.",
"Tôi không giết ông ta, dù bảy năm nay tôi đã mơ đến cái chết của ông ta không biết bao nhiêu lần. Nói ra chuyện đứng nghe trộm lúc 22:35 thì tôi phải giải thích vì sao, và mọi chuyện sẽ dẫn đến tên thật của tôi. Nhưng tôi cũng biết một điều: từ 22:38 đến 22:47 tôi ngồi với chú Tư trong bếp, và lúc tôi đi, chú vẫn ngồi một mình bên bếp lò, tay mân mê chén rượu, mắt nhìn về phía hành lang đông. Đêm nay tôi phải cầm được phong bì nâu, không để ai biết tôi là con gái của ai, và nếu được, để kẻ giết người phải trả giá thay vì một người vô tội."
]
D["missionsText"] = [
"Bỏ phiếu trúng người thật sự đã giết ông Thịnh (+3 điểm).",
"Lấy được phong bì màu nâu trong két sắt thư phòng (danh sách công nhân ngộ độc năm 1989 và giấy chứng tử của ba tôi), và cuối ván nó đang nằm trong tay tôi (+2 điểm).",
"Giữ kín căn phòng của tôi: tấm ảnh ba tôi và giấy khai sinh ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
]

# ---------- Tư: hung thủ ----------
T = ch["NV5"]; T["culprit"] = True
T["story"] = T["story"][:3] + [
"Nếu chuyện này lộ ra, tôi thành thằng ăn cắp già trước mặt cậu Quân. Tôi sẽ đi tù, thằng Bin mới bảy tuổi không còn ai nuôi. Tôi đã hứa với con trai tôi trước khi nó nhắm mắt là sẽ nuôi thằng Bin nên người.",
"Tối nay trong bữa ăn, ông chủ nói trước mặt mọi người: \"Tư, trước 11 giờ đêm nay mang cái bình Chu Đậu vào thư phòng, mai luật sư xem để định giá.\" Tôi cầm muôi canh mà tay run. 21:00 tôi mang ấm trà vào thư phòng, ông nhìn tôi rất lâu rồi nói: \"Trước 11 giờ mang cái bình vào đây. Rồi tao với mày nói chuyện.\" Ông biết rồi. Tôi chắc chắn ông biết rồi.",
"Tôi rửa bát đến 21:50 thì bà Lan xuống bếp tự pha trà gừng, không cho tôi đụng tay vào. Tôi thấy bà lấy từ túi áo ra một gói giấy nhỏ, quay lưng về phía tôi. Từ 22:00 đến 22:30 tôi ngồi trong phòng riêng sau bếp, uống mấy chén rượu cho có gan. 22:00 nghe chuông đồng hồ. 22:20 nghe cửa sau bếp kẹt mở, có ai đó ra ngoài. 22:30 tôi ra bếp đun nước. 22:38 cô Diệp vào xin nước nóng rồi ngồi lại nói chuyện, cô có vẻ bồn chồn lắm. 22:45 cậu Quân vào cửa sau, ướt như chuột lột, giày đầy bùn, xin tôi đừng nói với ai. Tôi gật đầu, như mọi lần. 22:47 cô Diệp về phòng, cậu Quân lên lầu, tôi ngồi lại một mình. Tôi nghĩ đến thằng Bin, và tôi quyết định vào quỳ trước ông chủ mà thú tội, xin ông cho tôi đi làm trả dần.",
"22:50 mất điện. Tôi thắp một cây nến, đi qua phòng ăn, phòng khách vắng tanh, sang hành lang đông. 22:52 tôi gõ khẽ rồi đẩy cửa thư phòng. Ông chủ đã tự thắp ngọn đèn dầu trên bàn, que diêm còn bốc khói. Ông ngồi lả trong ghế bành, giọng lè nhè như người say ngủ. Tôi quỳ xuống, kể hết: cái bình, mười tám cây vàng, thằng Bin. Ông nghe xong chỉ cười khan: \"Tao biết từ năm ngoái rồi, Tư. Mai mày sẽ biết tao định làm gì với mày.\" Rồi ông chống tay đứng dậy, lảo đảo đi tới két sắt, xoay mã, cúi xuống lấy ra một tờ giấy.",
"Tôi chỉ nghe thấy \"mai\" và \"làm gì với mày\". Tôi nghĩ đến công an, đến cái còng, đến thằng Bin đứng khóc ở cổng trại giam. Tôi nghĩ tờ giấy ấy là thứ ông sẽ đưa cho công an sáng mai. Tôi không biết mình đã cầm chiếc chặn giấy hình con nghê lên từ lúc nào. Khoảng 22:53, tôi đánh vào sau đầu ông, phía bên phải. Ông đổ sụp xuống trước két, tờ giấy vẫn nắm chặt trong tay, đè dưới ngực. Tôi không dám lật ông lên.",
"Ba mươi hai năm hầu hạ dạy tôi làm việc gì cũng phải gọn. Tôi lau chặn giấy bằng khăn tay rồi ném xuống gầm bàn. Tôi thổi tắt ngọn đèn dầu: nếu người ta thấy đèn đã thắp, người ta sẽ biết ông còn sống sau lúc mất điện, mà sau lúc mất điện thì chỉ có tôi lang thang với cây nến. Rồi tôi nhìn chiếc đồng hồ quả lắc mà tối nào tôi cũng lên dây. Tôi hiểu nó hơn ai hết. Tôi vặn kim tới 23:15 rồi lấy một tờ giấy nháp trong sọt rác chèn cho quả lắc đứng yên. Đến 11 giờ, cả nhà sẽ ngồi ở phòng khách mà không nghe chuông. Thế nào cũng có người nhận ra đồng hồ bị dừng từ trước, rồi đoán ông chết từ trước lúc mất điện, đúng lúc tôi đang ngồi trong bếp với cô Diệp.",
"22:54 tôi ra hành lang, mở tủ kính lấy cái bình giả. 22:55, trước cửa thư phòng, tôi buông tay cho nó rơi xuống sàn đá, rồi gõ cửa thật to, gọi thật to: \"Ông ơi, con lỡ tay làm vỡ bình.\" Tôi muốn cả nhà nghe thấy tôi đứng ở ngoài cánh cửa ấy. 22:58 tôi về phòng khách, giấu hai bàn tay sau lưng. Bà Lan bảo đừng làm phiền ông chủ, tôi vâng dạ. 23:00 cậu Quân và cô Diệp xuống. Từ 23:05 đến 23:25 tôi nói ra nhà kho sau bếp tìm đèn bão; tôi vục tay và ống áo vào thùng nước mưa ở đó mà kỳ cọ, rồi về phòng thay áo khác, treo chiếc áo ướt sau cửa. 23:25 tôi quay lại phòng khách, năm phút sau thì nghe cô Diệp hét.",
"Trước mặt mọi người, câu chuyện của tôi phải là: \"22:47 đến 22:52 tôi ngồi một mình trong bếp. 22:52 tôi thắp nến, lên hành lang lấy cái bình, 22:55 lỡ tay đánh rơi trước cửa thư phòng. Tôi gõ cửa, không ai trả lời, khe cửa tối om. Tôi chưa hề bước vào.\" Và tôi sẽ là người nói ra rằng cả nhà không ai nghe chuông 11 giờ, vì một ông quản gia ba mươi hai năm thì phải nhận ra điều đó. Nhưng tôi biết còn những kẽ hở: ngọn đèn dầu tôi thổi tắt, giọt sáp nến của tôi, chiếc áo ướt sau cửa phòng tôi, tờ giấy ông nắm chặt dưới ngực, và bàn tay tôi lúc mở tủ kính có sạch không, tôi không dám chắc. Tôi đã giết ông chủ, người từng cưu mang tôi. Đêm nay không ai được biết điều đó, vì thằng Bin."
]
T["missionsText"] = [
"Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
"Khi bỏ phiếu, đa số mọi người tin rằng ông chủ chết trước lúc mất điện 22:50 (+2 điểm).",
"Giữ kín căn phòng của tôi: biên nhận bán bình, giấy ra viện của thằng Bin và chiếc áo ướt sau cửa. Ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
]

# ---------- Thẻ ----------
card(cs, "V1-01", text=rep(get(cs, "V1-01")["text"], "Két sắt mở hé, bên trong còn một phong bì vàng và một phong bì nâu; ngăn trên có một vệt sạch bụi hình chữ nhật cỡ một phong bì, như vừa có thứ bị lấy đi.",
  "Két sắt mở hé, bên trong còn đủ ba phong bì xanh, vàng và nâu; ngăn trên có một vệt sạch bụi hình chữ nhật cỡ một tờ giấy gấp, như vừa có thứ bị lấy ra."),
  gm="Bị đánh từ phía sau, vết bên phải: người ra tay thuận tay phải. Thứ bị lấy ra khỏi két là tờ giấy ông Thịnh nắm trong tay (T-01).")
card(cs, "V1-03", text="Đèn dầu trên bàn đã tắt, nhưng bấc cháy đen, thông phong còn ám khói, mùi dầu hỏa nồng. Hộp diêm mở, một que diêm đã quẹt nằm cạnh. Trên thảm cạnh bàn có mấy giọt sáp nến trắng, còn mềm. Lò sưởi đã tắt, tro nguội.",
  gm="Đèn được thắp sau lúc mất điện 22:50 rồi bị thổi tắt: ông Thịnh còn sống sau 22:50. Sáp nến: có người cầm nến vào thư phòng sau khi mất điện (ai cầm nến tối nay: Tư, Lan).")
card(cs, "V1-04", text="Cốc trà gừng mật ong đã cạn. Đáy cốc còn một lớp cặn bột trắng, mùi đắng của thuốc.",
  gm="Ông Thịnh uống hết trà có thuốc ngủ của Lan nên ngủ gật trong ghế, không bật dậy được khi mất điện ngay mà sau đó mới thắp đèn.")
card(cs, "V1-08", text=get(cs, "V1-08")["text"] + " Trên một mảnh lớn có dấu đầu ngón tay màu nâu đỏ đã khô.", gm="Bình Chu Đậu là đồ giả. Người cầm bình lúc 22:55 có máu trên tay.")
card(cs, "V1-09", text="Tay vịn cầu thang phụ (nối hành lang đông với tầng 2) phủ một lớp bụi mỏng, có vài dấu tay mới, khô, sạch.",
  gm="Có người đi cầu thang phụ tối nay (Hiền lúc 22:25 và 22:48), nhưng không có máu: hung thủ không lên tầng 2 bằng lối này.")
card(cs, "V1-15", text=get(cs, "V1-15")["text"] + " Trên núm chốt tủ có một vệt nâu đỏ nhỏ, như ai đó vừa mở tủ bằng bàn tay vấy máu.",
  gm="Người lấy bình ra lúc 22:54 đã có máu trên tay, tức là án mạng xảy ra TRƯỚC khi bình được lấy. Tư là người lấy bình.")
card(cs, "V1-13", gm="Đồng hồ chạy đúng, không có chuông 23:00 nên đồng hồ bị dừng trước 23:00. Nhưng sổ do chính Tư ghi, và người hiểu chiếc đồng hồ nhất là Tư.")
card(cs, "T-01", text="Khi lật thi thể để đặt lên sofa, mọi người thấy dưới ngực ông Thịnh, trong bàn tay phải nắm chặt, là một tờ giấy gấp tư, chữ ông Thịnh: \"Cho thằng Bin, cháu chú Tư, 5 cây vàng chữa bệnh. Đưa Tư sáng 25. Chuyện cái bình bỏ qua.\"",
  gm="Ông Thịnh lấy tờ giấy này ra khỏi két để đưa cho Tư. Người cuối cùng gặp ông là Tư.")
card(cs, "T-03", gm="Tư được 5 cây vàng: ông Thịnh đã tha cho Tư. Lan mất gần hết. Bất ngờ cho Diệp.")
card(cs, "V2-01", gm="D là \"Doctor\". Hiền ở thư phòng 22:30 đến 22:48, nhưng ông Thịnh còn sống sau 22:50 (đèn dầu được thắp). Mồi nghi Hiền.")
card(cs, "V2-02", gm="Giấy nháp có sẵn tại chỗ. Mồi nghi Diệp.")
card(cs, "V2-08", loc="Phòng Hiền", title="Áo len và lá thư dở",
  text="Chiếc áo len cardigan màu kem cỡ lớn treo trên móc, đủ năm cúc sừng, khô ráo, không một vết bẩn. Trên bàn có lá thư viết dở, nét chữ run: \"Quân, chú có lỗi với mẹ con. Chú không mong con tha thứ...\". Lò sưởi nhỏ nguội lạnh, không có tro mới.",
  gm="Hiền có tội với bà Ngân nhưng áo sạch, không đốt gì: không phải hung thủ.")
card(cs, "V2-09", drop=True)
card(cs, "V2-10", text="Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\". Đèn pin và đôi găng tay vải để sẵn. Trên lưng ghế vắt một chiếc áo len cardigan màu kem cỡ nhỏ, đủ cúc, khô và sạch.",
  gm="Diệp là con ông Bảy và định mở két, nhưng không liên quan án mạng.")
card(cs, "V2-11", text=get(cs, "V2-11")["text"] + " Sau cửa treo chiếc áo đen quản gia, ống tay phải ướt sũng như vừa vò trong nước lạnh, đường chỉ cổ tay còn ám màu hồng nhạt. Trong túi áo là chiếc khăn tay gấp vội, loang vệt nâu.",
  gm="Bí mật bình Chu Đậu của Tư, và chiếc áo Tư mặc lúc ra tay, đã giặt vội ở nhà kho 23:05 đến 23:25.", kind="Then chốt")
card(cs, "V2-12", gm="Lan nghe Hiền về phòng lúc 22:50 và đi xuống lúc 22:54: Hiền không ở tầng dưới lúc 22:50 đến 22:54.")
cs["r2"].append({"id": "V2-14", "star": False, "loc": "Thư phòng", "title": "Phong bì xanh", "kind": "Động cơ",
  "text": "Ghi \"1986\". Giấy tờ viết tay của ông Thịnh: đêm 14/3/1986 bác sĩ Hiền say rượu, tiêm cho bà Ngân liều thuốc gấp mười, rồi ký giấy chứng tử ghi nhồi máu cơ tim. Kèm vỏ ống thuốc cũ.",
  "gm": "Bí mật của Hiền. Động cơ mạnh nhưng phong bì vẫn còn trong két."})

ballot = copy.deepcopy(B["ballot"]); ballot["culprit"]["answer"] = "NV5"; ballot["time"]["answer"] = "after"; ballot["time"]["scoreText"] = "Đúng thời điểm (sau 22:50)"
ballot["motive"]["options"] = [{"id": "m1986", "text": "Che giấu cái chết của bà Ngân năm 1986"}, {"id": "vase", "text": "Che giấu chuyện bán trộm bình Chu Đậu"},
  {"id": "m1989", "text": "Trả thù cho cái chết của công nhân năm 1989"}, {"id": "affair", "text": "Ngăn bí mật ngoại tình và tiền bạc bị lộ"}]
ballot["motive"]["answer"] = "vase"
sc = copy.deepcopy(B["scoring"]); M = sc["missions"]
ch["NV2"]["missionsText"] = ["Bỏ phiếu trúng người thật sự đã giết chồng tôi (+3 điểm).",
 "Lấy lại phong bì vàng: bản báo cáo thám tử về tôi và anh Khoa đang nằm trong két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Cuối ván, nếu nó nằm trong tay tôi, tôi được +2 điểm.",
 "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."]
M["NV2"] = [{"type": "holdsCard", "card": "V2-03", "pts": 2, "text": "Cuối ván đang giữ phong bì vàng"}, {"type": "notTopVoted", "who": "NV2", "pts": 1, "text": "Bà Lan không bị nhiều phiếu nhất"}]
M["NV1"] = [M["NV1"][0], {"type": "majority", "q": "time", "value": "after", "pts": 1, "text": "Đa số tin ông Thịnh chết sau 22:50"}]
M["NV3"] = [{"type": "cardHidden", "card": "V2-14", "pts": 2, "text": "Giữ kín được phong bì xanh chuyện năm 1986"}, {"type": "notTopVoted", "who": "NV3", "pts": 1, "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"}]
M["NV4"] = [{"type": "holdsCard", "card": "V2-04", "pts": 2, "text": "Cuối ván đang giữ phong bì nâu"}, {"type": "cardHidden", "card": "V2-10", "pts": 1, "text": "Giữ kín được ảnh ba và giấy khai sinh"}]
M["NV5"] = [{"type": "notTopVoted", "who": "NV5", "pts": 5, "text": "Chú Tư không bị nhiều phiếu nhất"}, {"type": "majority", "q": "time", "value": "before", "pts": 2, "text": "Đa số tin ông Thịnh chết trước 22:50"}, {"type": "cardHidden", "card": "V2-11", "pts": 1, "text": "Giữ kín được biên nhận và chiếc áo ướt"}]

solution = {
"summary": "Hung thủ là chú Mai Văn Tư. Ông Thịnh chết lúc khoảng 22:53, SAU khi mất điện. Tư vào thư phòng thú tội chuyện bán trộm bình Chu Đậu, tưởng ông chủ sắp gọi công an nên đánh chết ông, rồi thổi tắt đèn và dừng đồng hồ ở 23:15 để mọi người tưởng ông chết trước 22:50, lúc Tư đang ngồi trong bếp với Diệp.",
"chain": [
 ["Giờ 23:15 là giả, nhưng chưa xong", "Quả lắc bị chèn giấy (V1-02), không ai nghe chuông 23:00 (V1-13). Người chơi cũ sẽ dừng ở đây và kết luận ông chết trước 22:50. Đó chính là điều hung thủ muốn."],
 ["Ông Thịnh còn sống sau 22:50", "Lan nghe tiếng thịch ngay dưới sàn phòng mình lúc 22:53. Quân thấy cửa sổ thư phòng sáng đèn dầu lúc 22:51, có thêm ánh nến, rồi tối sập lúc 22:54. Đèn dầu đã được thắp rồi bị thổi tắt, que diêm đã quẹt (V1-03): chỉ cần thắp đèn khi đã mất điện. Cốc trà cạn (V1-04): ông uống hết thuốc ngủ nên gà gật trong ghế. Hiền rời đi 22:48 khi ông còn sống và két đã khóa (lời Hiền), lúc phát hiện xác két lại mở."],
 ["Ai vào thư phòng sau 22:50", "Sáp nến còn mềm trên thảm (V1-03): người cầm nến. Hiền cầm đèn pin, Lan còn ở trên lầu đến 22:58 (lời Hiền, V2-12). Tư cầm nến đi khắp tầng dưới từ 22:52."],
 ["Xác nhận Tư", "Vệt máu trên chốt tủ kính (V1-15) và dấu ngón tay máu trên mảnh bình (V1-08): người lấy bình lúc 22:54 đã có máu trên tay, tức án mạng xảy ra trước khi bình bị lấy, và Tư là người lấy bình. Áo đen ướt, khăn tay vệt nâu trong phòng Tư (V2-11). Tờ giấy dưới ngực nạn nhân là để đưa cho Tư (T-01). Tư nói khe cửa tối om là thật, vì chính Tư vừa thổi tắt đèn."],
 ["Loại trừ", "Quân thuận tay trái (V2-05), lên lầu từ 22:47. Diệp ở cánh tây với đèn pin. Phong bì xanh, vàng, nâu còn đủ trong két (V1-01): hung thủ không vào để lấy bí mật của mình."],
 ["Động cơ", "Bình Chu Đậu là đồ giả Bát Tràng (V1-08, V1-15), biên nhận bán bình (V2-11), \"11:00 Tư: chuyện cái bình\" (V1-06). Bi kịch: ông Thịnh đã tha thứ và để lại 5 cây vàng cho thằng Bin (T-01, T-03)."]
],
"epilogue": [
 {"who": "NV3", "say": "Bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Đêm ấy ông quỳ xuống van xin người bạn sắp chết, rồi bước ra khỏi thư phòng lúc mười giờ bốn mươi tám, mang theo nỗi sợ, nhưng không mang theo máu."},
 E["NV2"],
 {"who": "NV1", "say": "Quân. Nợ cờ bạc, một chữ ký giả, và một cuộc hẹn dưới mưa ở cổng sau. Anh đứng dưới cửa sổ thư phòng, và nhìn thấy cha mình lần cuối, vẫn còn sống, bên cạnh người bạn thân nhất của ông."},
 {"who": "NV4", "say": "Cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Cô vào nhà kẻ thù để tìm một tờ giấy. Nhưng ông Thịnh biết cô là ai từ lâu. Bản di chúc mới để lại cho cô một phần ba tài sản. Để chuộc lỗi."},
 {"who": "NV5", "say": "Và chú Tư. Ba mươi hai năm trung thành, một lần trộm. Mất điện, chú cầm nến vào thư phòng để thú tội. Ông chủ nói: tao biết từ năm ngoái rồi, rồi quay lưng mở két. Chú tưởng ông lấy giấy tờ gọi công an. Chiếc chặn giấy hình con nghê. Rồi chú thổi tắt đèn, vặn kim tới mười một giờ mười lăm, vì chú biết hơn ai hết: cả nhà sẽ nhận ra đồng hồ không đánh chuông. Thứ ông Thịnh nắm chặt trong tay đến lúc chết, là tờ giấy để lại năm cây vàng cho thằng Bin.", "mood": "slow"}
],
"debrief": ["Bạn có dừng lại ở chiếc đồng hồ, như lần trước?", "Ngọn đèn dầu và chốt tủ kính: ai đã nhìn thấy mà bỏ qua?"]
}
save("VIP", dict(vip_extra(), **{"rooms": ["HSVIP1", "HSVIP2", "HSVIP3", "HSVIP4"], "imgOwn": ["V1-03", "V1-04", "V1-08", "V1-15", "T-01", "V2-08", "V2-11"], "characters": [ch[k] for k in ["NV1","NV2","NV3","NV4","NV5"]], "cards": cs, "ballot": ballot, "scoring": sc, "solution": solution}))
