# Biến thể HSVIP3: cô Diệp là hung thủ. Bẫy cho người chơi cũ: lần này giờ 23:15 là THẬT, chuông 23:00 vẫn điểm.
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chung import *
ch = chars(); cs = cards(); E = epi()
V2 = json.load(open(os.path.join(ROOT, "tools/vu-an/bien-the/hoa-su-HSVIP2.json"), encoding="utf-8"))
v2c = {c["id"]: c for c in V2["characters"]}

# ---------- Quân ----------
edit_story(ch["NV1"], [
 ("Tôi xuống phòng khách lúc 23:00. Chú Hiền đã ngồi đó, nhưng chú đã thay sang áo gi-lê xám.",
  "Tôi xuống phòng khách lúc 23:00, đúng lúc chuông đồng hồ thư phòng điểm mười một tiếng vọng ra. Chú Hiền đã ngồi đó, vẫn chiếc áo len kem, mặt trắng bệch như vừa ốm dậy."),
 ("Tôi quay lại phòng khách được vài phút thì nghe cô Diệp hét lên ở thư phòng.",
  "Tôi quay lại phòng khách được vài phút thì nghe cô Diệp hét lên ở thư phòng. Lúc chạy qua, tôi để ý cô chỉ mặc sơ mi xanh, chiếc áo len kem cô mặc suốt tối đã biến đâu mất, dù trời lạnh cắt da."),
])

# ---------- Lan: lấy bản VIP2 rồi thêm chuông 23:00 và chuyện Diệp ----------
ch["NV2"] = copy.deepcopy(v2c["NV2"])
edit_story(ch["NV2"], [
 ("23:00 Quân và cô Diệp xuống.", "23:00 Quân và cô Diệp xuống, chuông đồng hồ thư phòng điểm 11 giờ ngay lúc ấy, nghe rõ mồn một."),
 ("Ông ngồi đó thì tôi không dám đứng dậy.", "Ông ngồi đó thì tôi không dám đứng dậy. Cô Diệp nói đi lấy nến từ 23:10, mười phút sau mới về, trên tay hai cây nến, người chỉ còn chiếc sơ mi xanh, tay áo sơ mi ướt đẫm như vừa rửa vội. Chiếc áo len kem cô mặc lúc tối đã không còn."),
])

# ---------- Hiền: bản VIP2, thêm chuông 23:00 ----------
ch["NV3"] = copy.deepcopy(v2c["NV3"])
edit_story(ch["NV3"], [
 ("23:00 Quân và cô Diệp xuống. Từ 23:05 tôi ngồi bên lò sưởi cạnh bà Lan, không nói nổi câu nào, cứ nhìn đồng hồ đeo tay mà đếm từng giờ đến sáng.",
  "23:00 Quân và cô Diệp xuống, đồng hồ thư phòng điểm 11 giờ, tôi đếm đủ mười một tiếng. Từ 23:05 tôi ngồi bên lò sưởi cạnh bà Lan, không nói nổi câu nào. 23:10 cô Diệp cầm đèn pin đi lấy nến, đi về phía hành lang đông, 23:20 mới quay lại, mặt tái nhợt, không còn mặc áo len."),
 ("Người còn ấm, đồng hồ quả lắc dừng ở 23:15, và tôi nói theo nó: chết khoảng 15 đến 20 phút trước.",
  "Người còn ấm thật, máu ở vết thương chưa đông hết. Đồng hồ quả lắc dừng ở 23:15. Tôi nói: chết khoảng 15 đến 20 phút trước. Đó là lời của một bác sĩ, không phải lời của cái đồng hồ."),
])

# ---------- Tư ----------
edit_story(ch["NV5"], [
 ("22:58 tôi về phòng khách. Bác sĩ Hiền mặc áo gi-lê ngồi đó cùng bà Lan. Bà Lan bảo đừng làm phiền ông chủ. 23:00 cậu Quân và cô Diệp xuống. Chính lúc ấy tôi thấy có gì đó sai: đáng lẽ phải có chuông 11 giờ từ thư phòng vọng ra, vậy mà cả nhà ngồi đó không ai nghe thấy gì. Cái đồng hồ ấy chưa bao giờ sai.",
  "22:58 tôi về phòng khách. Bác sĩ Hiền ngồi đó với cây đèn pin, rồi bà Lan cầm nến xuống. Bà Lan bảo đừng làm phiền ông chủ. 23:00 cậu Quân và cô Diệp xuống, đúng lúc chuông đồng hồ thư phòng điểm mười một tiếng, đều như mọi đêm. Tôi còn nghĩ: ông chủ ngủ say thật, chuông to thế mà không thấy ông ra. 23:10 cô Diệp hỏi nến để đâu, tôi bảo trong tủ chăn khăn đầu cầu thang phụ tầng hai."),
])

# ---------- Diệp: hung thủ ----------
D = ch["NV4"]; D.pop("accomplice", None); D["culprit"] = True
i = next(k for k, p in enumerate(D["story"]) if p.startswith("23:00 tôi cầm đèn pin"))
D["story"] = D["story"][:i] + [
"23:00 tôi cầm đèn pin nhỏ xuống phòng khách, chuông đồng hồ thư phòng điểm 11 giờ vọng tới. Mọi người đều ở đó. Chú Tư kể vừa đánh vỡ bình trước cửa thư phòng mà gõ cửa không ai thưa, bà Lan bảo ông chủ ngủ rồi. Ông ngủ say. Cả nhà đang ở đây. Két sắt chỉ cách tôi một hành lang. Bảy năm, tôi chưa từng có lúc nào như thế này.",
"23:10 tôi hỏi chú Tư nến để đâu. Chú bảo trong tủ chăn khăn ở đầu cầu thang phụ tầng hai. Cầu thang phụ bắt đầu ngay cạnh cửa thư phòng. Tôi soi đèn pin qua đám mảnh bình vỡ, đẩy cửa. Phòng tối om, ông Thịnh ngủ gục trong ghế bành, cốc trà gừng đã cạn. Tôi quỳ trước két, thử từng số cuối: 1980, 1981... Đến 1986 thì cánh két bật mở. Phong bì nâu \"Cầu Đất 1989\" nằm đó. Tôi vừa cầm lên thì sau lưng có tiếng ghế kêu.",
"Ông Thịnh đã tỉnh, giọng khàn đặc vì thuốc: \"Diệp... con gái ông Bảy, phải không? Tôi biết từ ngày cô bước vào nhà này.\" Tôi lùi lại, phong bì rơi khỏi tay xuống sàn trước két. Ông lảo đảo bước tới, nói \"Để tôi...\" rồi cúi xuống nhặt nó lên. Tôi không nghe thấy gì nữa ngoài tiếng tim mình. Tôi chỉ nghĩ ông sẽ cất nó vào két, khóa lại, và sáng mai đuổi tôi đi, hoặc tệ hơn. Chiếc chặn giấy hình con nghê nằm trên bàn, ngay tầm tay. Khoảng 23:15, tôi đánh vào sau đầu ông, phía bên phải. Ông ngã xuống, bàn tay quờ trúng vạt áo len của tôi, giật đứt một chiếc cúc, rồi buông ra.",
"Tôi đứng trong bóng tối, đèn pin rọi xuống sàn. Chiếc đồng hồ quả lắc vẫn tích tắc, kim chỉ 23:15. Tôi đã gõ máy cho ông Thịnh tám tháng, tôi biết thói quen của căn nhà này: một chiếc đồng hồ đang chạy thì chẳng ai để ý, nhưng một chiếc đồng hồ bị dừng thì ai cũng sẽ nghĩ có kẻ dừng nó để dựng giờ giả. Và lúc 23:15, chỉ có bà Lan và bác sĩ Hiền ngồi cạnh nhau trước mặt cả nhà. Tôi lấy một tờ nháp đánh máy trong sọt rác, gấp nhỏ, chèn cho quả lắc đứng yên. Tôi không vặn kim. Tôi để nó nói thật, vì tôi biết sẽ không ai tin nó. Tôi lau chặn giấy bằng vạt áo len rồi ném xuống gầm bàn, nhặt phong bì nâu nhét vào cạp váy.",
"Tôi lên cầu thang phụ, tay còn dính máu, có lẽ đã quệt lên tay vịn. Ở tủ chăn khăn đầu cầu thang, tôi cởi chiếc áo len mẹ đan, vạt áo loang máu, thiếu một cúc, cuộn tròn nhét xuống đáy dưới chồng khăn trải giường. Tôi lau tay vào một chiếc khăn, lấy hai cây nến, rồi đi cầu thang chính xuống. 23:20 tôi về phòng khách với hai cây nến, chỉ còn chiếc sơ mi xanh. Không ai hỏi, hoặc có hỏi mà tôi không nhớ. 23:28 tôi nói sẽ mang nến cho ông chủ. Tôi phải là người đầu tiên bước vào, để mọi vết tay, vết chân của tôi trong thư phòng đều có lý do. Tôi đặt tay lên cổ ông, rồi hét lên.",
"Khi mọi người lật thi thể, tôi thấy chiếc cúc áo của mình rơi ra dưới ngực ông. Tôi đã không nghĩ đến nó. Rồi bản nháp di chúc được đọc lên: một phần ba vàng và tiền cho con gái Nguyễn Văn Bảy, để chuộc lỗi. Ông đã định đưa phong bì nâu cho tôi. Ông cúi xuống nhặt nó để trao cho tôi.",
"Trước mặt mọi người, câu chuyện của tôi phải là: \"22:47 tôi về phòng, 23:00 xuống phòng khách. 23:10 đến 23:20 tôi lên tủ khăn lấy nến, cởi áo len trên phòng vì nóng. 23:28 mang nến cho ông chủ thì thấy ông đã chết.\" Tôi phải để mọi người tin rằng chiếc đồng hồ nói dối, như mọi chiếc đồng hồ bị dừng khác. Nhưng tôi biết còn những kẽ hở: chiếc cúc dưới ngực ông, chiếc áo dưới đáy tủ khăn, vệt máu trên tay vịn và trên cây nến tôi cầm, phong bì nâu tôi giấu trong phòng, con số 6 tôi vừa viết vào sổ tay, và chuông 11 giờ mà cả nhà đều nghe. Tôi đã giết người đàn ông đã giết ba tôi. Đêm nay không ai được biết, trước khi tôi kịp mang phong bì nâu ra khỏi căn nhà này."
]
D["missionsText"] = [
"Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
"Khi bỏ phiếu, đa số mọi người tin rằng ông Thịnh chết trước 23:00, tức là chiếc đồng hồ nói dối (+2 điểm).",
"Cuối ván, phong bì nâu đang nằm trong tay tôi. Tôi đã giấu nó trong phòng mình, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy và giữ lấy (+1 điểm)."
]

# ---------- Thẻ ----------
card(cs, "V1-01", text=rep(get(cs, "V1-01")["text"], "bên trong còn một phong bì vàng và một phong bì nâu", "bên trong còn một phong bì xanh và một phong bì vàng"),
  gm="Bị đánh từ phía sau, vết bên phải: người ra tay thuận tay phải. Thứ bị lấy khỏi két là phong bì nâu (Cầu Đất 1989).")
card(cs, "V1-02", gm="Quả lắc bị chèn giấy, nhưng LẦN NÀY kim không bị vặn: cả nhà nghe chuông 23:00 nên đồng hồ còn chạy sau 23:00. 23:15 là giờ thật.")
card(cs, "V1-03", gm="Ông Thịnh ngủ gục trong ghế vì thuốc của Lan nên không thắp đèn khi mất điện. Không chứng minh được ông chết trước 22:50.")
card(cs, "V1-04", text="Cốc trà gừng mật ong đã cạn. Đáy cốc còn một lớp cặn bột trắng, mùi đắng của thuốc.", gm="Ông Thịnh uống hết trà có thuốc ngủ nên ngủ say qua lúc mất điện và tiếng bình vỡ.")
card(cs, "V1-09", gm="Hung thủ rời hiện trường lên tầng 2 bằng cầu thang phụ. Đầu cầu thang là tủ chăn khăn, nơi có nến dự trữ.")
card(cs, "V1-13", gm="Đồng hồ chạy đúng. Cả nhà nghe chuông 23:00 (lời Quân, Lan, Hiền, Tư): đồng hồ còn chạy sau 23:00.")
card(cs, "T-01", gm="Cúc áo len cardigan kem cỡ nhỏ của Diệp (áo mẹ đan). Người chơi cũ sẽ nghĩ ngay đến Hiền, nhưng áo Hiền còn đủ cúc.")
card(cs, "T-03", gm="Bất ngờ cho Diệp: ông Thịnh đã định chuộc lỗi với cô. Lan mất gần hết.")
card(cs, "V2-01", gm="D là \"Doctor\". Hiền ở thư phòng 22:30 đến 22:48 nhưng ông Thịnh còn sống sau 23:00. Mồi nghi Hiền, cũng có thể làm người chơi nghi Diệp.")
card(cs, "V2-02", gm="Giấy nháp do Diệp đánh máy. Thẻ này trỏ đúng về Diệp, nhưng ai cũng lấy được từ sọt rác.")
card(cs, "V2-04", loc="Phòng Diệp", text="Nhét dưới nệm giường: phong bì nâu ghi \"Cầu Đất 1989\", mép phong bì có vệt nâu đỏ. Bên trong là danh sách 7 công nhân ngộ độc sau đợt phun thuốc tháng 8/1989, một người chết: Nguyễn Văn Bảy. Kèm bản sao giấy chứng tử ghi \"sốt rét\", chữ ký: BS Đỗ Văn Hiền.",
  gm="Phong bì bị lấy khỏi két lúc án mạng nằm trong phòng Diệp. Vệt máu trên mép.")
card(cs, "V2-08", **{k: V2["cards"]["r2"][[c["id"] for c in V2["cards"]["r2"]].index("V2-08")][k] for k in ("loc", "title", "text", "gm")})
card(cs, "V2-09", text="Tủ đựng chăn khăn ở đầu cầu thang phụ, cả tầng hai dùng chung. Hộp nến dự trữ thiếu hai cây; trên cây nến còn lại có dấu ngón tay màu nâu đỏ. Dưới đáy chồng khăn trải giường có một chiếc áo len cardigan màu kem cỡ nhỏ cuộn tròn: thiếu cúc thứ ba, cúc sừng 2 lỗ, vạt phải loang vết nâu sẫm. Một chiếc khăn mặt bị vò nhàu, dính vệt nâu.",
  gm="Áo len của Diệp, khớp chiếc cúc ở T-01. Người lấy nến lúc 23:10 đến 23:20 có máu trên tay: Diệp.")
card(cs, "V2-10", text="Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\", dấu hỏi bị gạch, bên cạnh viết vội số 6 bằng bút chì. Đôi găng tay vải để sẵn trên bàn, chưa dùng.",
  gm="Diệp là con ông Bảy và đã mở được két (mã 1986). Không có áo len trong phòng dù cô nói cởi áo trên phòng.")
card(cs, "V2-12", gm="Củng cố lời khai của Lan về tiếng bước chân Hiền lúc 22:25 và 22:50.")
cs["r2"].append([c for c in V2["cards"]["r2"] if c["id"] == "V2-14"][0])

ballot = copy.deepcopy(B["ballot"]); ballot["culprit"]["answer"] = "NV4"
ballot["time"] = {"label": "Ông Thịnh chết trước hay sau lúc chuông 23:00?", "options": [{"id": "before", "text": "Trước 23:00"}, {"id": "after", "text": "Sau 23:00"}], "answer": "after", "scoreText": "Đúng thời điểm (sau 23:00)"}
ballot["motive"]["options"][2]["text"] = "Giành lại hồ sơ, trả thù cho công nhân chết năm 1989"; ballot["motive"]["answer"] = "m1989"
sc = copy.deepcopy(B["scoring"]); M = sc["missions"]
M["NV3"] = V2["scoring"]["missions"]["NV3"]
M["NV4"] = [{"type": "notTopVoted", "who": "NV4", "pts": 5, "text": "Cô Diệp không bị nhiều phiếu nhất"}, {"type": "majority", "q": "time", "value": "before", "pts": 2, "text": "Đa số tin ông Thịnh chết trước 23:00"}, {"type": "holdsCard", "card": "V2-04", "pts": 1, "text": "Cuối ván đang giữ phong bì nâu"}]

solution = {
"summary": "Hung thủ là cô Tô Ngọc Diệp, tên thật Nguyễn Ngọc Diệp. Ông Thịnh chết đúng lúc 23:15. Diệp lấy cớ đi lấy nến để mở két lấy phong bì nâu, bị ông Thịnh tỉnh dậy bắt gặp và đánh chết ông. Cô chèn giấy cho đồng hồ dừng mà không vặn kim, để mọi người tưởng giờ 23:15 là giả.",
"chain": [
 ["Đồng hồ dừng nhưng không nói dối", "Quả lắc bị chèn giấy (V1-02), nhưng cả nhà nghe chuông 23:00 (lời Quân, Lan, Hiền, Tư; V1-13). Đồng hồ còn chạy sau 23:00, kim không bị vặn. Người chơi cũ thấy giấy chèn là tin ngay giờ giả: đó là cái bẫy."],
 ["Giờ chết 23:00 đến 23:28", "Hiền khám thấy người còn ấm, máu chưa đông. Cốc trà cạn (V1-04): ông ngủ say qua lúc mất điện, nên đèn chưa thắp (V1-03) không chứng minh ông chết trước 22:50."],
 ["Ai vắng mặt lúc 23:15", "Lan và Hiền ngồi cạnh nhau trước mặt cả nhà. Quân ở nhà xe, Tư ở nhà kho, Diệp đi lấy nến từ 23:10 đến 23:20, và đường lên tủ khăn là cầu thang phụ ngay cạnh cửa thư phòng."],
 ["Xác nhận Diệp", "Cúc áo trong tay nạn nhân (T-01) khớp chiếc áo len cỡ nhỏ thiếu cúc giấu dưới đáy tủ khăn (V2-09), không phải áo Hiền (V2-08). Dấu tay máu trên cây nến dự trữ và vệt máu tay vịn cầu thang phụ (V1-09). Diệp về 23:20 không còn mặc áo len (lời Quân, Lan, Hiền) nhưng phòng cô không có áo (V2-10). Phong bì nâu bị lấy khỏi két (V1-01) nằm dưới nệm phòng Diệp, mép dính máu (V2-04). Sổ tay có thêm số 6 của mã két."],
 ["Động cơ", "Diệp là con ông Nguyễn Văn Bảy (V2-10), vào nhà để lấy hồ sơ 1989. Bi kịch: ông Thịnh biết cô là ai và đã định chuộc lỗi (T-03)."]
],
"epilogue": [
 E["NV5"], E["NV2"],
 V2["solution"]["epilogue"][2],
 {"who": "NV3", "say": "Bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Đêm ấy ông quỳ xuống van xin người bạn sắp chết, rồi rời thư phòng khi Thịnh vẫn còn sống. Và lần này, giờ chết ông đọc lên, là giờ thật."},
 {"who": "NV4", "say": "Và cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Mười một giờ mười, cô nói đi lấy nến. Két sắt mở ở con số một chín tám sáu. Ông Thịnh tỉnh dậy, gọi đúng tên cha cô, rồi cúi xuống nhặt phong bì nâu, để trao cho cô. Cô đã không đợi ông nói hết câu. Chiếc đồng hồ dừng ở mười một giờ mười lăm, và lần này, nó không nói dối. Cô chỉ chèn giấy cho nó đứng yên, vì cô biết, người ta sẽ không bao giờ tin một chiếc đồng hồ đã dừng.", "mood": "slow"}
],
"debrief": ["Ai đã nghe chuông 11 giờ mà không nói ra?", "Lần trước chiếc cúc áo chỉ về ai? Lần này bạn có kiểm tra cỡ áo không?"]
}
save("HSVIP3", dict(vip_extra(), **{"imgOwn": ["V1-04", "V2-04", "V2-08", "V2-09", "V2-10"], "characters": [ch[k] for k in ["NV1","NV2","NV3","NV4","NV5"]], "cards": cs, "ballot": ballot, "scoring": sc, "solution": solution}))
