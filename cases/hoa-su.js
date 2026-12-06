// Sinh tự động bởi tools/make_case.py từ tools/vu-an/hoa-su.json — sửa file JSON rồi chạy lại.
window.KBS_CASES = window.KBS_CASES || {};
window.KBS_CASES["hoa-su"] = {
 "id": "hoa-su",
 "title": "Đêm cuối ở biệt thự Hoa Sứ",
 "brand": "Hoa Sứ",
 "tagline": "Đà Lạt, đêm Giáng sinh 1996. Mất điện, đứt dây điện thoại, đèo bị cây đổ chắn. Một xác chết trong thư phòng.",
 "hero": "Ai đã giết\nông chủ đồn điền?",
 "welcome": "Chào mừng đến biệt thự Hoa Sứ. Đêm nay... sẽ có người phải chết.",
 "map": "hoa-su",
 "mapTitle": "Sơ đồ biệt thự",
 "mapDetailCard": "V2-12",
 "players": 5,
 "minutes": 150,
 "difficulty": "Trung bình",
 "rules": [
  "Mỗi người chỉ thấy kịch bản của mình. Bạn được nói dối, trừ một điều: không được bịa nội dung một thẻ manh mối đã công khai.",
  "Ai không phải hung thủ thì kịch bản nói rõ điều đó. Hung thủ cũng được báo trong kịch bản.",
  "Thẻ bạn rút được là của bạn: tự quyết công khai cho cả bàn, giữ kín, hoặc trao cho người khác.",
  "Quản trò là máy: tự đọc lời dẫn, đếm giờ, mở vòng, phát thẻ và tính điểm. Khi mọi người bấm 'Sẵn sàng', vòng sẽ kết thúc sớm."
 ],
 "intro": [
  "Đà Lạt, đêm Giáng sinh 24/12/1996. Ông Lương Bá Thịnh, 64 tuổi, chủ đồn điền trà Thịnh Phát, được tìm thấy đã chết trong thư phòng lúc 23:30. Công an chỉ lên được khi trời sáng. Năm người trong biệt thự phải tìm ra ai đã ra tay trước bình minh.",
  "Bữa tối. 19:00, năm người ngồi vào bàn cùng ông Thịnh ở biệt thự Hoa Sứ. Giữa bữa, ông gõ ly và nói ba điều:",
  "\"9 giờ sáng mai luật sư Phạm từ Sài Gòn lên. Tôi sẽ lập di chúc mới.\"",
  "\"Trong nhà này có người đã phản bội tôi. Có những chuyện từ mười năm trước, Quân, con cũng phải được biết. Sáng mai mọi chuyện sẽ được nói ra.\"",
  "\"Tư, trước 11 giờ đêm nay mang cái bình Chu Đậu ở tủ kính hành lang vào thư phòng, mai luật sư xem để định giá.\"",
  "Bữa ăn kết thúc trong im lặng lúc 20:30. Ông Thịnh vào thư phòng như mọi tối.",
  "Cơn bão. 22:15 mưa trái mùa đổ xuống, gió rất lớn. 22:50 một cây thông đổ đè đường dây, cả biệt thự mất điện, điện thoại bàn cũng mất tín hiệu. 22:55 có tiếng đồ vỡ lớn ở tầng dưới. 23:30 cô Diệp hét lên: ông Thịnh nằm sấp trên sàn thư phòng, trước két sắt mở hé.",
  "Lời bác sĩ Hiền. Bác sĩ Hiền khám thi thể dưới ánh nến và kết luận: ông Thịnh bị đánh mạnh vào sau đầu, chết \"khoảng 15 đến 20 phút trước, người còn ấm\". Đồng hồ quả lắc trong thư phòng dừng ở 23:15.",
  "### Những điều ai cũng biết",
  "Sơ đồ biệt thự. Tầng 1: phòng khách (có lò sưởi, cầu thang chính lên tầng 2), phòng ăn, bếp (cửa sau ra vườn, phía sau là phòng chú Tư và nhà kho), thư phòng ở cánh đông (cửa sổ nhìn ra vườn), phòng cô Diệp ở cánh tây. Hành lang đông nối phòng khách với thư phòng, có tủ kính bày đồ cổ và chân cầu thang phụ lên tầng 2. Tầng 2: phòng vợ chồng ông Thịnh, phòng Quân, phòng dành cho khách (bác sĩ Hiền ngủ lại đêm nay). Nhà xe có máy phát điện nằm ở cuối vườn.",
  "Đồng hồ thư phòng. Đồng hồ quả lắc đánh chuông mỗi giờ và đánh 1 tiếng mỗi nửa giờ, nghe rõ khắp tầng 1. Cả nhà nhớ đã nghe chuông 10 giờ.",
  "Trang phục bữa tối. Đà Lạt tháng Chạp lạnh buốt, ông Thịnh mặc sơ mi trắng, gi-lê đen. Còn ai mặc gì, ai thay áo lúc nào, mỗi người tự nhớ trong kịch bản của mình.",
  "Đường sá. Cây đổ chắn đèo, không ai ra vào được biệt thự trong đêm."
 ],
 "characters": [
  {
   "id": "NV1",
   "name": "Lương Minh Quân",
   "short": "Quân",
   "age": 35,
   "gender": "nam",
   "role": "Con trai duy nhất của ông Thịnh",
   "look": "Áo khoác dạ nâu",
   "room": "Phòng Quân",
   "color": "#b9894f",
   "story": [
    "Tôi là Lương Minh Quân, ba mươi lăm tuổi, đứa con trai duy nhất của Lương Bá Thịnh. Người ta nhìn vào thì thấy một cậu ấm sắp thừa kế cả một đồn điền trà. Không ai thấy một thằng con lớn lên dưới cái bóng của người cha không bao giờ hài lòng, kể cả với bàn tay trái tôi dùng để cầm đũa. Ông từng trói tay trái tôi vào lưng ghế suốt một mùa hè để bắt tôi viết tay phải. Tôi vẫn thuận tay trái. Có lẽ đó là lần duy nhất tôi thắng ông.",
    "Mẹ tôi, bà Ngân, mất tháng 3 năm 1986, năm tôi hai mươi lăm tuổi. Giấy chứng tử ghi nhồi máu cơ tim, do chú Hiền ký. Chú Hiền là bạn thân của cha, cũng là người lớn duy nhất trong nhà này từng ngồi nghe tôi nói. Mẹ mất chưa đầy hai năm, cha cưới bà Lan, một ca sĩ phòng trà chỉ hơn tôi bảy tuổi. Tôi chưa bao giờ gọi bà ta là mẹ, và tôi tin bà ta cưới cha vì tiền. Chú Tư, người quản gia, là người đã nuôi tôi từ lúc còn đỏ hỏn. Còn cô thư ký Diệp mới vào làm tám tháng thì kín như bưng. Tôi từng buông vài câu đùa với cô, cô nhìn tôi như nhìn người lạ.",
    "Tôi biết người ta nói gì về mình: học kinh tế bỏ dở, làm ăn ở Sài Gòn thua lỗ, rồi sa vào bài bạc. Họ nói đúng. Có điều họ không biết tôi đã lún sâu tới đâu. Tôi nợ Hai Sẹo, chủ sòng ở Sài Gòn, sáu mươi cây vàng. Người của Hai Sẹo không đòi nợ bằng giấy tờ. Tháng trước, đường cùng, tôi làm cái việc mà đến giờ nghĩ lại vẫn còn run tay: tôi giả chữ ký của cha trên giấy ủy quyền bán hai mươi héc-ta đất trà ở Cầu Đất. Người mua đã đặt cọc ba mươi cây, tôi đem trả bớt nợ. Ngày 26 họ lên xem đất. Nếu cha biết trước ngày đó, ông sẽ không la mắng đâu. Ông sẽ gọi công an, và tôi sẽ đi tù vì tội giả mạo giấy tờ. Vì vậy chuyện này tôi phải giấu bằng mọi giá. Nói ra bây giờ, khi cha vừa chết, thì tôi chẳng khác gì tự đeo bảng \"tôi có động cơ giết người\" lên cổ.",
    "Bữa tối nay cha gõ ly và tuyên bố mai lập di chúc mới. Ông nói trong nhà có kẻ phản bội, có những chuyện từ mười năm trước mà \"Quân, con cũng phải được biết\". Tôi ngồi chết lặng. Tôi chắc chắn ông đã biết chuyện đất, còn \"chuyện mười năm trước\" thì tôi không hiểu ông ám chỉ điều gì.",
    "Ăn xong, khoảng 20:30, tôi ngồi đánh cờ tướng với chú Hiền ở phòng khách. Chú mặc chiếc áo len màu kem quen thuộc nhưng đi cờ lơ đễnh, tay cầm quân hơi run, thua tôi liền hai ván. Đến 21:30 chú bảo mệt rồi lên phòng. Tôi ngồi lại uống rượu một mình. 21:45 tôi lấy hết can đảm vào thư phòng xin cha ba mươi cây vàng để khất nợ. Cha đập bàn, hét to tới mức chắc cả nhà đều nghe: \"Mày sẽ không có một xu!\" Lúc ông quay lưng đi, tôi làm một việc hèn hạ: tôi nhét cây bút máy Parker vàng trên bàn của ông vào túi. Tôi cần một thứ làm tin với người của Hai Sẹo. 21:55 tôi đóng sầm cửa đi ra.",
    "Tôi quay về phòng khách uống tiếp. Lúc chuông đồng hồ thư phòng điểm 10 giờ, tôi thấy bà Lan bưng một cốc nước nóng đi về phía thư phòng. Khoảng 22:10 bà quay ra, đi thẳng lên lầu, mặt căng như dây đàn. Hai mươi phút sau, khi mưa đã trút xuống, tôi lẻn ra bằng cửa sau bếp, cánh cửa kẹt kêu một tiếng làm tôi giật mình, rồi đội mưa ra cổng sau. Từ 22:25 đến 22:35 tôi đứng dưới mưa với tay chân của Hai Sẹo. Tôi đưa hắn cây bút, van xin khất nợ đến Tết. Hắn cười khẩy, nổ xe máy bỏ đi.",
    "Trên đường về, khoảng 22:38 đến 22:41, tôi dừng lại dưới cửa sổ thư phòng. Tôi sợ cha phát hiện mất bút, muốn biết ông còn thức không. Qua khe rèm, đèn trong phòng vẫn sáng. Cha đang cúi xuống trước két sắt, và ngay sau lưng ông có một người đứng sát, mặc áo màu sáng. Kính mờ hơi nước, mưa táp vào mặt, tôi không thấy rõ ai. Tôi chỉ nghĩ cha đang bàn chuyện với ai đó rồi vội bỏ đi. Đến giờ tôi vẫn tự hỏi, giá lúc ấy tôi gõ cửa sổ thì sao. Nhưng nếu kể ra điều này, tôi sẽ phải giải thích vì sao lại có mặt ngoài vườn giữa đêm mưa, và câu chuyện sẽ kéo đến cây bút, đến Hai Sẹo, đến tờ giấy ủy quyền.",
    "22:45 tôi vào bếp bằng cửa sau, ướt sũng, giày bê bết bùn. Chú Tư và cô Diệp đang ngồi trong bếp. Tôi xin chú Tư đừng nói với ai, chú gật đầu như mọi lần chú bao che cho tôi từ hồi bé. 22:47 tôi lên phòng bằng cầu thang chính, thay quần áo, nhét đôi giày dưới gầm giường. 22:50 điện tắt phụt. 22:55 dưới nhà có tiếng đồ vỡ rất lớn.",
    "Tôi xuống phòng khách lúc 23:00. Chú Hiền đã ngồi đó, nhưng chú đã thay sang áo gi-lê xám. Bà Lan, chú Tư và cô Diệp cũng có mặt. Chú Tư nói lỡ tay làm vỡ bình trước cửa thư phòng. Bà Lan vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Khoảng 23:05 bà nhờ tôi ra nhà xe nổ máy phát điện. Tôi ở đó một mình đến 23:25, máy hết dầu, không nổ. Tôi quay lại phòng khách được vài phút thì nghe cô Diệp hét lên ở thư phòng.",
    "Tôi không giết cha. Tôi hận ông, nhưng tôi không giết ông. Đêm nay tôi phải tìm ra ai đã làm, đồng thời giữ cho cái giá treo cổ mang tên tờ giấy ủy quyền không rơi xuống đầu mình."
   ],
   "missionsText": [
    "Bỏ phiếu trúng người thật sự đã giết ba tôi (+3 điểm).",
    "Giấu chuyện tôi giả chữ ký ba để bán 20 ha đất ở Cầu Đất. Tờ giấy ủy quyền đó cùng mảnh giấy nợ \"Hai Sẹo: 60 cây\" đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
    "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
   ]
  },
  {
   "id": "NV2",
   "name": "Hà Thu Lan",
   "short": "Bà Lan",
   "age": 42,
   "gender": "nữ",
   "role": "Vợ kế, cưới năm 1988",
   "look": "Áo dài nhung đỏ đô",
   "room": "Phòng Lan",
   "color": "#a8323e",
   "story": [
    "Tôi là Hà Thu Lan, bốn mươi hai tuổi. Người ta gọi tôi là bà Thịnh, vợ kế của ông chủ đồn điền Thịnh Phát. Mười năm trước tôi còn đứng hát ở một phòng trà ở Sài Gòn, dưới ánh đèn vàng và những tràng vỗ tay. Năm 1988 tôi cưới anh Thịnh. Ai cũng bảo tôi đổi giọng hát lấy vàng. Có lẽ họ đúng một nửa. Nửa còn lại là tôi đã từng nghĩ mình được yêu. Chúng tôi không có con. Mấy năm nay, căn biệt thự này lạnh hơn cả sương Đà Lạt. Anh Thịnh nghiêm khắc, đa nghi, nhìn tôi như nhìn một món đồ trang trí đã cũ.",
    "Trong nhà này không ai đứng về phía tôi. Quân, con chồng tôi, không thèm giấu vẻ khinh bỉ. Chú Tư quản gia trung thành với Quân hơn với tôi. Còn cô thư ký Diệp trẻ trung, kín đáo, được anh Thịnh đối xử dịu dàng đến lạ. Tôi không ngây thơ đến mức không hiểu điều đó có thể có nghĩa là gì. Người duy nhất còn lịch sự với tôi là bác sĩ Hiền. Ông khám cho tôi, kê cho tôi thuốc an thần Diazepam 5 mg, mỗi tối một viên, vì đã nhiều năm tôi không ngủ được nếu không có nó.",
    "Tôi cũng có một điều để không ngủ được. Ba năm nay tôi có anh Khoa, một nhạc công ở Sài Gòn, người duy nhất còn nhìn tôi như một người đàn bà. Tôi đã rút dần khoảng bốn mươi cây vàng từ tiền của chồng để Khoa mở một phòng trà, cái phòng trà chúng tôi hứa sẽ cùng nhau đứng hát. Tháng trước tôi biết anh Thịnh thuê thám tử. Bản báo cáo nằm trong một phong bì vàng trong két sắt thư phòng. Tôi biết mã két là 1986, năm bà Ngân mất, vì từng đứng sau cửa nhìn anh mở. Nghĩ mà xem: ông ta dùng năm người vợ cũ chết làm mã két, còn tôi sống bên cạnh mười năm chẳng được nhớ đến. Nếu phong bì ấy đến tay luật sư, tôi sẽ ra đi tay trắng với cái danh đàn bà ngoại tình, lừa tiền chồng. Khoa cũng sẽ bị lôi vào. Còn nếu bây giờ người ta biết chuyện này, người vợ có tình nhân, sắp bị gạch tên khỏi di chúc, sẽ là người đầu tiên họ nhìn vào.",
    "Trong bữa tối, khi anh Thịnh nói \"trong nhà này có người đã phản bội tôi\", tôi biết đó là nói mình. Mai luật sư đến lúc 9 giờ. Tôi chỉ còn đêm nay.",
    "20:30 tôi về phòng trên tầng hai, viết dở một bức thư cho Khoa. 21:50 tôi xuống bếp tự pha một cốc trà gừng mật ong. Chú Tư đòi pha giúp, tôi gạt đi. Tôi quay lưng lại, đổ gói bột hai viên thuốc ngủ đã nghiền sẵn vào cốc, vo gói giấy ném vào sọt rác. Tôi không chắc lão Tư có thấy không. Kế hoạch rất đơn giản: anh Thịnh ngủ say, nửa đêm tôi vào mở két lấy phong bì vàng. Thuốc ngủ không giết ai. Tôi chỉ cần một đêm anh ta không mở mắt.",
    "22:00, lúc đi qua hành lang, tôi nghe chuông đồng hồ điểm 10 giờ và thấy Quân ngồi uống rượu ở phòng khách. Trong thư phòng, anh Thịnh nhấp vài ngụm rồi đặt cốc xuống, nhìn tôi: \"Ngày mai em sẽ biết anh biết những gì.\" 22:10 tôi ra về, cốc trà còn gần đầy. Tôi lo anh uống không đủ để ngủ say.",
    "Tôi lên phòng ngồi chờ trong bóng tối, tai dỏng từng tiếng động. Khoảng 22:25 tôi nghe cửa phòng bác sĩ Hiền, ngay đối diện phòng tôi, mở ra. Sàn gỗ kêu cót két theo bước chân đi về phía cầu thang phụ rồi xuống dưới. 22:50 điện vụt tắt. Đúng lúc ấy tôi nghe tiếng chân vội vã đi lên từ cầu thang phụ, rồi cánh cửa phòng đối diện đóng lại. Năm phút sau dưới nhà có tiếng đồ vỡ rất lớn.",
    "22:58 tôi cầm nến xuống phòng khách. Bác sĩ Hiền đã ngồi đó với cây đèn pin, mặc áo gi-lê xám. Tôi để ý vì lúc ăn tối ông mặc áo len màu kem. Ông bảo: \"Tôi vừa ở trên phòng xuống, mất điện quá.\" Rồi chú Tư bước vào, nói lỡ tay làm vỡ cái bình trước cửa thư phòng, gõ cửa mà không thấy ông chủ trả lời. Tim tôi thót lại. Tôi vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền anh ấy.\" Tôi sợ ai bước vào cũng sẽ thấy cốc trà. 23:00 Quân và cô Diệp xuống. 23:05 tôi nhờ Quân ra nhà xe nổ máy phát, để bớt người mà lẻn vào thư phòng.",
    "Nhưng tôi không đi đâu được. Từ 23:05 đến 23:30 bác sĩ Hiền ngồi cạnh tôi bên lò sưởi, nói chuyện không ngừng, không rời tôi nửa bước. Hai lần ông nhìn đồng hồ đeo tay rồi nói to: \"Mới 11 giờ 10\", rồi \"11 giờ 15 rồi đấy\". Lúc ấy tôi chỉ thấy phiền. Rồi 23:30 cô Diệp hét lên.",
    "Tôi đã bỏ thuốc vào cốc trà của chồng. Nhưng tôi thề có trời, tôi không giết anh ấy. Giờ đây tôi phải chứng minh điều đó mà không để cái phong bì vàng bị mở ra trước mặt mọi người."
   ],
   "missionsText": [
    "Bỏ phiếu trúng người thật sự đã giết chồng tôi (+3 điểm).",
    "Giấu chuyện tôi qua lại với anh Khoa ở Sài Gòn. Anh Thịnh đã thuê thám tử theo dõi, bản báo cáo kèm ảnh chụp lén nằm trong phong bì màu vàng ở két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
    "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
   ]
  },
  {
   "id": "NV3",
   "name": "Đỗ Văn Hiền",
   "short": "Bác sĩ Hiền",
   "age": 61,
   "gender": "nam",
   "role": "Bạn thân, bác sĩ riêng của gia đình 25 năm",
   "look": "Sơ mi kẻ, khoác áo len cardigan",
   "room": "Phòng Hiền",
   "color": "#cfc3a3",
   "story": [
    "Tôi là Đỗ Văn Hiền, sáu mươi mốt tuổi, bác sĩ. Cả vùng Đà Lạt này gọi tôi là \"ông bác sĩ hiền\", vừa theo tên, vừa theo tính. Hai mươi lăm năm tôi là bác sĩ riêng của nhà họ Lương. Tôi và Thịnh là bạn học từ thời còn đi chân đất. Vợ tôi mất đã lâu, tôi không có con, nên thằng Quân với tôi chẳng khác gì con ruột. Chính vì thế mà cái tội của tôi với nó mới nặng đến vậy.",
    "Tháng 3 năm 1986, bà Ngân, mẹ thằng Quân, lên cơn hen nặng giữa đêm. Tối hôm đó tôi đã uống rượu. Tôi vẫn đến, vẫn tiêm, và tôi tiêm nhầm liều gấp mười. Chị ấy đi trước khi trời sáng. Tôi ký giấy chứng tử ghi nhồi máu cơ tim bằng chính bàn tay đã cầm ống tiêm. Thịnh biết hết. Anh ta không tố cáo tôi. Anh ta làm điều còn tệ hơn: giữ lấy nó. Mười năm nay, hễ Thịnh cần một chữ ký bác sĩ là tôi phải ký. Năm 1989, một công nhân phun thuốc tên Nguyễn Văn Bảy chết vì ngộ độc thuốc trừ sâu ở đồn điền, và tôi đã ký tờ giấy ghi \"sốt rét\". Toàn bộ chuyện năm 1986 Thịnh cất trong một phong bì màu xanh, khóa trong két sắt thư phòng. Tôi sống mười năm như một con chó bị xích, và cái xích ấy nằm trong két.",
    "Việc tôi giấu không phải chỉ vì sợ đi tù. Nếu sự thật lộ ra, ba mươi năm làm nghề của tôi, từng ca đỡ đẻ, từng đêm thức trắng bên giường bệnh, sẽ chỉ còn lại một dòng: kẻ say rượu giết người rồi làm giấy tờ giả. Và thằng Quân, đứa duy nhất còn gọi tôi bằng hai tiếng \"chú Hiền\" bằng cả tấm lòng, sẽ biết người nó tin nhất đã giết mẹ nó. Điều đó tôi không chịu nổi.",
    "Trong bữa tối nay, Thịnh nói về \"những chuyện từ mười năm trước\" mà Quân phải được biết. Rồi anh ta ghé tai tôi: \"Mười giờ rưỡi qua thư phòng. Tôi có chuyện.\" Từ 20:30 đến 21:30 tôi ngồi đánh cờ với Quân ở phòng khách, trong chiếc áo len cardigan màu kem. Tôi không nhìn nổi ván cờ, tay cầm quân run lẩy bẩy, thua nó hai ván. 21:30 tôi viện cớ mệt để lên phòng và đi đi lại lại đến mòn cả sàn.",
    "22:25 tôi rời phòng, đi cầu thang phụ xuống hành lang đông để không ai thấy. 22:30 tôi bước vào thư phòng, đúng lúc đồng hồ quả lắc đánh một tiếng báo mười rưỡi. Thịnh nói anh ta bị ung thư gan, sống không quá nửa năm. Anh ta muốn nhẹ lòng trước khi chết, nên sáng mai sẽ nói hết chuyện năm 1986 và năm 1989 với Quân và luật sư. Tôi van xin anh ta. Ông bác sĩ sáu mươi mốt tuổi quỳ xuống van xin. Thịnh chỉ nói: \"Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\" Anh ta muốn nhẹ lòng bằng cách đặt cả gánh nặng lên vai tôi.",
    "Khoảng 22:40, Thịnh mở két, cúi xuống cất phong bì xanh. Tôi không nhớ mình đã quyết định lúc nào. Tôi chỉ nhớ trong tay mình là chiếc chặn giấy bằng đồng hình con nghê trên bàn, và tôi đánh mạnh vào sau đầu anh ta, phía bên phải. Thịnh ngã xuống, bàn tay vớ lấy vạt áo len của tôi rồi buông ra. Tôi là bác sĩ, tôi biết anh ta đã đi ngay lúc ấy.",
    "Tám phút sau đó là tám phút tỉnh táo nhất đời tôi. Tôi lấy phong bì xanh, để mặc két mở. Tôi lau chặn giấy bằng khăn tay rồi ném xuống gầm bàn. Rồi tôi nhìn chiếc đồng hồ quả lắc và nghĩ ra cách cứu mình: tôi vặn kim tới 23:15, lấy một tờ giấy nháp trong sọt rác gấp lại chèn cho quả lắc đứng yên. Đến 23:15, tôi sẽ lo cho mình đang ngồi cạnh một ai đó.",
    "22:48 tôi ra khỏi thư phòng, lên cầu thang phụ. Tay tôi còn dính máu, có thể đã chạm vào tay vịn. Chiếc áo len đứt mất một cúc, vạt áo dính máu. Đầu cầu thang có cái tủ chăn khăn cả tầng hai dùng chung; tôi cởi áo, cuộn tròn, nhét tạm xuống đáy tủ dưới chồng khăn trải giường, định đêm khuya quay lại mang đi đốt. Vừa về tới phòng thì 22:50 điện tắt. Trong bóng tối tôi rửa tay, ném phong bì xanh vào lò sưởi nhỏ của phòng; vội quá, tôi không chắc nó đã cháy hết. Tôi khoác áo gi-lê xám. Tôi không dám quay lại tìm chiếc cúc. 22:52 tôi cầm đèn pin xuống phòng khách bằng cầu thang chính, ngồi xuống như một ông già bị mất điện làm tỉnh giấc.",
    "22:55 có tiếng vỡ ở phía thư phòng, tim tôi như ngừng đập. 22:58 bà Lan xuống, rồi Tư vào, nói làm vỡ bình trước cửa thư phòng và gõ cửa không ai trả lời. May thay bà Lan gạt đi: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" 23:00 Quân và cô Diệp xuống. Từ 23:05 tôi ngồi bên bà Lan cạnh lò sưởi, không rời bà nửa bước. Hai lần tôi nhìn đồng hồ đeo tay và nói to: \"Mới 11 giờ 10\", rồi \"11 giờ 15 rồi đấy\". 23:30 cô Diệp hét lên. Tôi quỳ xuống khám thi thể của người bạn mình vừa giết, và tuyên bố anh ta chết \"khoảng 15 đến 20 phút trước, người còn ấm\". Tôi ngửi thấy mùi thuốc an thần trong cốc trà gừng, mùi của chính thứ thuốc tôi kê cho bà Lan, và tôi nói to điều đó lên. Rồi lúc mọi người còn xúm quanh thi thể, tôi nói lên lấy túi thuốc. Tôi rẽ qua tủ khăn. Chiếc áo đã biến mất. Có ai đó trong căn nhà này đã cầm nó, và đang im lặng. Tôi không biết người đó là ai, cũng không biết người đó muốn gì ở tôi.",
    "Trước mặt mọi người, câu chuyện của tôi phải là: \"21:30 tôi lên phòng đọc sách, không ra khỏi phòng cho đến khi mất điện, 22:52 thì xuống phòng khách. Tối nay tôi không hề vào thư phòng.\" Ai hỏi về chiếc áo len, tôi sẽ nói bị đổ rượu nên thay. Nhưng tôi biết còn những kẽ hở: chiếc cúc áo không biết rơi ở đâu, chiếc áo len đã biến khỏi tủ khăn, không biết đang nằm trong tay ai, đống tro chưa cháy hết trong lò sưởi phòng tôi, phòng bà Lan nằm ngay đối diện, và có thể còn một vệt máu trên tay vịn cầu thang phụ. Tôi là người đã giết Lương Bá Thịnh, và không ai được biết điều đó. Đêm nay, đến khi trời sáng, tôi phải là ông bác sĩ hiền mà ai cũng tin."
   ],
   "missionsText": [
    "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
    "Khi bỏ phiếu, đa số mọi người tin rằng Thịnh chết sau lúc mất điện 22:50 (+2 điểm).",
    "Chuyện năm 1986 không bị lộ. Tôi đã đốt phong bì xanh trong lò sưởi nhỏ phòng mình nhưng có thể chưa cháy hết, ở vòng điều tra 2 ai lục phòng tôi là có thể thấy mảnh giấy còn sót. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +1 điểm."
   ],
   "culprit": true
  },
  {
   "id": "NV4",
   "name": "Tô Ngọc Diệp",
   "short": "Cô Diệp",
   "age": 28,
   "gender": "nữ",
   "role": "Thư ký riêng, mới làm 8 tháng",
   "look": "Sơ mi xanh, khoác áo len cardigan",
   "room": "Phòng Diệp",
   "color": "#4f7fa8",
   "story": [
    "Ở biệt thự Hoa Sứ, ai cũng gọi tôi là cô Diệp, thư ký Tô Ngọc Diệp, hai mươi tám tuổi, gõ máy chữ nhanh và ít nói. Không ai biết tên thật của tôi là Nguyễn Ngọc Diệp. Tôi lấy họ mẹ để không ai trong đồn điền này nhớ ra cái tên Nguyễn Văn Bảy.",
    "Ba tôi là công nhân phun thuốc ở đồn điền Thịnh Phát. Năm 1989, khi tôi hai mươi mốt tuổi, ba đi làm về sau một ca phun thuốc, nôn thốc nôn tháo, rồi co giật trên chiếc chõng tre. Mấy chú cùng tổ cũng ngã bệnh. Ba mất sau hai ngày. Giấy chứng tử ghi \"sốt rét\", chữ ký bác sĩ nguệch ngoạc đến mức tôi không đọc ra tên ai. Nhà tôi nhận hai cây vàng \"tiền phúng\" kèm lời dặn đừng nói lung tung. Mẹ tôi cầm hai cây vàng đó mà khóc, vì nhà nghèo quá nên không dám trả lại.",
    "Bảy năm sau, tôi học đánh máy, đổi họ, xin vào làm thư ký cho chính người đàn ông đã mua sự im lặng của nhà tôi. Tám tháng nay ngày nào tôi cũng gõ thư cho ông ta, pha trà cho ông ta, và chờ. Tôi tin hồ sơ về những công nhân ngã bệnh năm 1989 nằm trong két sắt thư phòng. Đó là thứ duy nhất có thể trả lại cho ba tôi một cái chết có tên thật. Tôi phải giấu mình là ai. Một đứa con gái đổi họ để lẻn vào nhà kẻ thù, đêm nay lại là người đầu tiên thấy xác ông ta: người ta chỉ cần biết đến đó là đã đủ kết tội tôi, không cần nghe thêm chữ nào.",
    "Kỳ lạ là ông Thịnh đối xử với tôi tốt đến lạ. Bà Lan vì thế mà nhìn tôi như nhìn kẻ thù. Cậu Quân từng tán tỉnh, tôi né đi. Chỉ có chú Tư quản gia là hiền lành, hay phần cơm cho tôi. Còn bác sĩ Hiền thì tôi chỉ biết là bác sĩ của gia đình.",
    "Tối nay trời lạnh, tôi khoác chiếc áo len cardigan màu kem mẹ đan cho, cúc sừng hai lỗ, mặc suốt bữa tối. 21:10, ông Thịnh gọi tôi vào thư phòng đọc cho tôi đánh máy tờ \"Việc sáng 25/12\". Có một dòng tôi nhớ nguyên: \"10:00 — Nói với Quân chuyện mẹ nó năm 1986. Bác sĩ Hiền phải có mặt.\" Tôi không hiểu chuyện 1986 là gì. Khi ông mở két cất bản chính, tôi thấy bên trong có ba phong bì: xanh, vàng và nâu. Phong bì nâu ghi \"Cầu Đất 1989\". Tim tôi đập mạnh đến mức tôi sợ ông nghe thấy. Tôi kịp nhìn ông xoay mã: 1, 9, 8, còn số cuối bị tay ông che mất. 21:40 ông cho tôi về.",
    "Tôi ngồi trong phòng mình ở cánh tây, nghe cậu Quân cãi nhau với cha từ 21:45 đến 21:55, nghe chuông 10 giờ. 22:33 tôi sang cánh đông xem ông Thịnh đã đi ngủ chưa, vì tôi định nửa đêm thử mã két. Từ 22:35 đến 22:37 tôi đứng nín thở ngoài cửa thư phòng. Tôi nghe giọng ông Thịnh, mệt mỏi: \"...Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\" Rồi một giọng đàn ông khác, trầm và nhỏ, tôi chỉ nghe được \"...anh Thịnh... xin anh...\". Sợ bị bắt gặp, tôi rời đi. Nói ra điều này thì tôi phải thú nhận mình đứng nghe trộm, và người ta sẽ hỏi tại sao.",
    "22:38 tôi đi thẳng qua phòng ăn vào bếp, không gặp ai trên đường. Chú Tư đang ngồi cạnh bếp lò, ấm nước đang sôi, người chú phảng phất mùi rượu. Tôi xin nước nóng rồi ngồi lại nói chuyện cho tay bớt run. 22:45 cậu Quân vào từ cửa sau, ướt sũng, giày dính bùn, xin chú Tư đừng nói với ai. 22:47 tôi về phòng. 22:50 mất điện. 22:55 có tiếng đồ vỡ.",
    "23:00 tôi cầm đèn pin nhỏ xuống phòng khách. Mọi người đều ở đó, bác sĩ Hiền mặc áo gi-lê. Từ 23:10 đến 23:20 tôi nói là đi lấy thêm nến. Chú Tư bảo nến dự trữ để trong tủ chăn khăn ở đầu cầu thang phụ tầng hai. Tôi soi đèn pin vào tủ, và dưới chồng khăn trải giường bị nhét vội có một chiếc áo len cardigan màu kem cuộn tròn. Cỡ đàn ông, thiếu một cúc, vạt áo ướt và loang một vệt nâu sẫm. Cổ áo thêu chữ D. Tôi đứng lặng trong bóng tối. Cả tối nay chỉ có một người đàn ông mặc áo len kem, và người đó đã lặng lẽ đổi sang gi-lê xám. Tôi nhớ lại giọng đàn ông van xin trong thư phòng lúc 22:35. Tôi chưa biết chuyện gì đã xảy ra, nhưng tôi biết chiếc áo này có thể bẻ gãy một người. Tôi cuộn nó vào khăn quàng của mình, mang về phòng, nhét xuống đáy chiếc vali mây dưới gầm giường. Rồi tôi cởi áo len của mình vắt lên ghế, lấy hai cây nến, 23:20 quay lại phòng khách. 23:28 tôi nói sẽ mang nến cho ông chủ, thật ra là muốn biết ông đã ngủ say chưa. Cửa thư phòng không khóa. Ông nằm sấp cạnh két mở, đèn dầu trên bàn chưa thắp. Tôi chạm vào tay ông: đã lạnh. Tôi hét lên. Trong nửa phút trước khi mọi người chạy tới, tôi kịp liếc vào két: phong bì xanh đã mất, phong bì vàng và nâu vẫn còn. Phong bì của ba tôi nằm cách tay tôi một gang, và tôi đã không dám lấy. Khi mọi người lật thi thể, tôi thấy chiếc cúc áo trong tay ông. Lúc ấy tôi hiểu hết.",
    "Tôi không giết ông ta. Nhưng tôi sẽ không nói ra ai đã giết. Người đó vừa làm điều mà bảy năm nay tôi chỉ dám mơ. Và nếu ông ta bị bắt đêm nay vì tội giết ông Thịnh, chuyện năm 1989 sẽ chìm theo ông ta. Tôi cần ông ta còn tự do, và còn sợ tôi: chiếc áo dưới đáy vali là thứ một ngày nào đó sẽ buộc ông ta nói ra sự thật về những công nhân chết năm 1989. Đêm nay tôi phải che cho người đàn ông ấy, cầm được phong bì nâu, và không để ai biết tôi là con gái của ai."
   ],
   "missionsText": [
    "Cuối ván, bác sĩ Hiền không phải người bị cả bàn bỏ phiếu nhiều nhất (+3 điểm). Tôi không được điểm khi bầu trúng hung thủ.",
    "Lấy được phong bì màu nâu trong két sắt thư phòng (danh sách công nhân ngộ độc năm 1989 và giấy chứng tử của ba tôi), và cuối ván nó đang nằm trong tay tôi (+2 điểm).",
    "Giữ kín căn phòng của tôi: tấm ảnh ba tôi, giấy khai sinh và chiếc áo len giấu trong vali đều nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
   ],
   "accomplice": true
  },
  {
   "id": "NV5",
   "name": "Mai Văn Tư",
   "short": "Chú Tư",
   "age": 58,
   "gender": "nam",
   "role": "Quản gia, làm cho nhà họ Lương 32 năm",
   "look": "Áo đen quản gia",
   "room": "Phòng Tư",
   "color": "#6f7a68",
   "story": [
    "Tôi là Mai Văn Tư, năm mươi tám tuổi, quản gia nhà họ Lương. Tôi vào làm ở đây từ năm hai mươi sáu tuổi, tính đến nay đã ba mươi hai năm. Tôi thuộc từng tiếng kẹt của cánh cửa, từng bậc thang kêu cót két, từng tiếng chuông của chiếc đồng hồ quả lắc trong thư phòng. Tối nào đúng 18 giờ tôi cũng lên dây nó và chỉnh giờ theo đài, rồi ghi vào sổ công việc. Hai chục năm nay nó chưa sai một phút.",
    "Cậu Quân do tay tôi bế từ lúc còn đỏ hỏn. Bà Ngân mất rồi, ông chủ bận bịu, nên cậu lớn lên bên cạnh tôi nhiều hơn bên cha. Cậu hư thì tôi biết, nhưng với tôi cậu vẫn là thằng bé hay trốn ra vườn trà. Ông chủ nghiêm khắc, nhưng ông từng cưu mang tôi lúc khó, cái ơn ấy tôi chưa bao giờ quên. Bà Lan thì tôi không ưa, người đàn bà bước vào nhà khi mộ bà Ngân cỏ còn chưa xanh. Bác sĩ Hiền thì tôi quen mấy chục năm. Cô Diệp hiền lành, dễ mến, tôi hay để phần cơm cho cô.",
    "Vợ tôi mất sớm, con trai tôi mất vì tai nạn, để lại thằng Bin. Năm 1994 thằng Bin bị bệnh tim, bác sĩ nói phải mổ ở Sài Gòn, không mổ thì không qua nổi năm. Tôi không có tiền. Tôi cũng không dám hỏi ông chủ, vì cả đời ông chưa cho ai vay một đồng. Thế là tôi làm cái việc cả đời tôi chưa từng nghĩ mình sẽ làm. Tôi lén đem bán chiếc bình men lam Chu Đậu thế kỷ 15 trong tủ kính hành lang cho một tay buôn đồ cổ, được mười tám cây vàng, rồi đặt vào đó một chiếc bình giả làm ở Bát Tràng. Thằng Bin được mổ, giờ nó chạy nhảy khỏe mạnh. Hai năm không ai hay biết. Đêm nào tôi cũng đi ngang cái tủ kính đó và cúi mặt xuống.",
    "Nếu chuyện này lộ ra, tôi thành thằng ăn cắp già trước mặt cậu Quân. Tôi sẽ đi tù, thằng Bin không còn ai nuôi. Chưa kể, đêm nay ông chủ chết, mà tôi lại là người đập vỡ cái bình ngay trước cửa thư phòng. Người ta sẽ chẳng cần hỏi thêm gì.",
    "Tối nay trong bữa ăn, ông chủ nói trước mặt mọi người: \"Tư, trước 11 giờ đêm nay mang cái bình Chu Đậu vào thư phòng, mai luật sư xem để định giá.\" Tôi cầm muôi canh mà tay run. Một người biết xem đồ cổ chỉ cần lật đáy bình là biết. 21:00 tôi mang ấm trà vào thư phòng, ông dặn lại lần nữa: \"Trước 11 giờ mang cái bình vào đây.\" Tôi quyết định rồi: cái bình sẽ \"vô tình\" vỡ.",
    "Tôi rửa bát đến 21:50 thì bà Lan xuống bếp tự pha trà gừng, không cho tôi đụng tay vào. Tôi thấy bà lấy từ túi áo ra một gói giấy nhỏ, quay lưng về phía tôi. Từ 22:00 đến 22:30 tôi ngồi trong phòng riêng sau bếp, uống mấy chén rượu cho có gan. 22:00 nghe chuông đồng hồ. 22:20 nghe cửa sau bếp kẹt mở, có ai đó ra ngoài. 22:30 tôi ra bếp đun nước. 22:38 cô Diệp vào xin nước nóng rồi ngồi lại nói chuyện, cô có vẻ bồn chồn lắm. 22:45 cậu Quân vào cửa sau, ướt như chuột lột, giày đầy bùn, xin tôi đừng nói với ai. Tôi gật đầu, như mọi lần. 22:47 cô Diệp về phòng, cậu Quân lên lầu, tôi ngồi lại một mình.",
    "22:50 mất điện. Tôi nghĩ trời giúp mình. 22:52 tôi thắp nến, lên hành lang đông, lấy cái bình trong tủ kính. 22:55, trước cửa thư phòng, tôi buông tay cho nó rơi xuống sàn đá. Tiếng vỡ vang cả nhà. Tôi gõ cửa: \"Ông ơi, con lỡ tay làm vỡ bình.\" Không ai trả lời. Khe cửa tối om, không một tia sáng. Tôi nghĩ ông đã ngủ nên không dám mở cửa. Giờ nghĩ lại, giá lúc ấy tôi mở cửa ra...",
    "22:58 tôi về phòng khách. Bác sĩ Hiền mặc áo gi-lê ngồi đó cùng bà Lan. Bà Lan bảo đừng làm phiền ông chủ. 23:00 cậu Quân và cô Diệp xuống. Chính lúc ấy tôi thấy có gì đó sai: đáng lẽ phải có chuông 11 giờ từ thư phòng vọng ra, vậy mà cả nhà ngồi đó không ai nghe thấy gì. Cái đồng hồ ấy chưa bao giờ sai. Từ 23:05 đến 23:25 tôi ra nhà kho sau bếp tìm đèn bão, một mình, lục mãi mới thấy. 23:25 tôi quay lại phòng khách, năm phút sau thì nghe cô Diệp hét.",
    "Tôi không giết ông chủ. Tôi là kẻ trộm, nhưng không phải kẻ giết người. Đêm nay tôi phải giữ kín chuyện cái bình, và bằng mọi giá không để ai đổ tội cho cậu Quân."
   ],
   "missionsText": [
    "Bỏ phiếu trúng người thật sự đã giết ông chủ (+3 điểm).",
    "Giấu chuyện tôi lén bán chiếc bình men lam Chu Đậu của ông chủ để lấy tiền mổ tim cho thằng cháu. Tờ biên nhận bán bình và giấy ra viện của cháu đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +2 điểm.",
    "Bảo vệ cậu Quân: cuối ván, cậu ấy không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
   ]
  }
 ],
 "locations": {
  "r1": [
   "Thư phòng",
   "Hành lang đông",
   "Vườn",
   "Phòng khách",
   "Bếp"
  ],
  "r2": [
   "Thư phòng",
   "Phòng Quân",
   "Phòng Lan",
   "Phòng Hiền",
   "Phòng Diệp",
   "Phòng Tư",
   "Hành lang tầng 2"
  ]
 },
 "roomOwner": {
  "Phòng Quân": "NV1",
  "Phòng Lan": "NV2",
  "Phòng Hiền": "NV3",
  "Phòng Diệp": "NV4",
  "Phòng Tư": "NV5"
 },
 "cards": {
  "scene": [
   {
    "id": "V1-01",
    "star": false,
    "loc": "Thư phòng",
    "title": "Thi thể",
    "text": "Ông Thịnh nằm sấp trước két sắt mở hé, đầu hướng vào két. Vết thương sâu ở sau đầu, lệch về bên phải. Không có dấu vật lộn. Dưới gầm bàn có chiếc chặn giấy bằng đồng hình con nghê, nặng chừng 1,5 kg, đáy dính máu, có vẻ đã bị lau qua. Két sắt mở hé, bên trong còn một phong bì vàng và một phong bì nâu; ngăn trên có một vệt sạch bụi hình chữ nhật cỡ một phong bì, như vừa có thứ bị lấy đi.",
    "kind": "Then chốt",
    "gm": "Bị đánh từ phía sau, vết bên phải: người ra tay thuận tay phải. Quân thuận tay trái. Thứ bị lấy khỏi két là phong bì xanh (chuyện năm 1986)."
   },
   {
    "id": "V1-02",
    "star": false,
    "loc": "Thư phòng",
    "title": "Đồng hồ quả lắc",
    "text": "Kim chỉ 23:15. Quả lắc đứng yên; giữa quả lắc và thành hộp có chèn một mẩu giấy gấp nhỏ. Mặt kính nguyên, đồng hồ không đổ.",
    "kind": "Then chốt",
    "gm": "Đồng hồ bị dừng có chủ ý. Giờ 23:15 là giả."
   },
   {
    "id": "V1-03",
    "star": false,
    "loc": "Thư phòng",
    "title": "Đèn dầu",
    "text": "Trên bàn có đèn dầu đầy dầu, bấc trắng chưa từng cháy. Hộp diêm bên cạnh còn nguyên, chưa que nào bị quẹt. Lò sưởi đã tắt, tro nguội.",
    "kind": "Then chốt",
    "gm": "Nếu ông Thịnh còn sống và còn thức lúc mất điện 22:50, ông đã thắp đèn."
   }
  ],
  "r1": [
   {
    "id": "V1-04",
    "star": false,
    "loc": "Thư phòng",
    "title": "Cốc trà gừng",
    "text": "Cốc trà gừng mật ong còn khoảng ba phần tư. Đáy có cặn bột trắng, mùi đắng của thuốc.",
    "kind": "Nhiễu",
    "gm": "Có thuốc ngủ của Lan, nhưng ông Thịnh chỉ uống vài ngụm, không đủ ngủ say."
   },
   {
    "id": "V1-06",
    "star": false,
    "loc": "Thư phòng",
    "title": "Bản đánh máy",
    "text": "Tờ \"VIỆC SÁNG 25/12\": 9:00 Luật sư Phạm, ký di chúc mới, đưa luật sư phong bì vàng. 10:00 Nói với Quân chuyện mẹ nó năm 1986, bác sĩ Hiền phải có mặt. 11:00 Tư: chuyện cái bình. 14:00 Gọi Cầu Đất hỏi lô đất 20 ha, ai đã đến xem? Phong bì nâu: gửi luật sư mang về Sài Gòn.",
    "kind": "Động cơ",
    "gm": "Cho cả năm người một động cơ."
   },
   {
    "id": "V1-08",
    "star": false,
    "loc": "Hành lang đông",
    "title": "Mảnh bình vỡ",
    "text": "Mảnh gốm men lam vương đầy sàn trước cửa thư phòng, có vài giọt sáp nến. Một mảnh đáy in mực xanh: \"Bát Tràng 1993\".",
    "kind": "Động cơ",
    "gm": "Bình Chu Đậu thế kỷ 15 là đồ giả. Trỏ về Tư."
   },
   {
    "id": "V1-09",
    "star": false,
    "loc": "Hành lang đông",
    "title": "Cầu thang phụ",
    "text": "Trên tay vịn cầu thang phụ (nối hành lang đông với tầng 2), ngang tầm tay có một vệt nâu đỏ nhỏ đã khô.",
    "kind": "Then chốt",
    "gm": "Hung thủ rời hiện trường lên tầng 2. Tầng 2 có phòng Lan, Quân, Hiền."
   },
   {
    "id": "V1-10",
    "star": false,
    "loc": "Vườn",
    "title": "Dấu giày",
    "text": "Dưới cửa sổ thư phòng có dấu giày nam cỡ lớn in trên bùn đỏ, mũi giày quay vào cửa sổ, rồi đi tiếp về phía cửa sau bếp. Cửa sổ vẫn cài chốt từ bên trong, rèm hở một khe, bậu cửa khô ráo: người này chỉ đứng ngoài nhìn vào.",
    "kind": "Nhiễu",
    "gm": "Của Quân, lúc nhìn trộm qua khe rèm. Cửa cài trong nên không ai vào thư phòng từ vườn."
   },
   {
    "id": "V1-11",
    "star": false,
    "loc": "Vườn",
    "title": "Cổng sau",
    "text": "Ở cổng sau có một đầu lọc thuốc lá Jet còn mới, đúng loại Quân hút cả tối ở phòng khách, và vết bánh xe máy lạ trên đất ướt, như vừa có người đi xe máy tới rồi quay về.",
    "kind": "Nhiễu",
    "gm": "Quân ra cổng sau gặp người đòi nợ (Hai Sẹo). Nối với giấy nợ ở phòng Quân."
   },
   {
    "id": "V1-13",
    "star": false,
    "loc": "Bếp",
    "title": "Sổ công việc của chú Tư",
    "text": "\"24/12. 18:00 lên dây, chỉnh giờ đồng hồ thư phòng theo đài, đúng giờ. Đồng hồ đánh chuông mỗi giờ, một tiếng mỗi nửa giờ.\"",
    "kind": "Then chốt",
    "gm": "Đồng hồ chạy đúng. Nếu chạy đến 23:15 thì phải có chuông 23:00, mà không ai nghe."
   },
   {
    "id": "V1-14",
    "star": false,
    "loc": "Phòng khách",
    "title": "Gói giấy cạnh lò sưởi",
    "text": "Trong sọt rác cạnh lò sưởi phòng khách có một gói giấy nhỏ vo tròn, còn dính bột trắng. Giấy in tên một nhà thuốc ở Đà Lạt và dòng \"Đơn của bà Hà Thu Lan\".",
    "kind": "Nhiễu",
    "gm": "Lan bỏ thuốc ngủ vào trà gừng lúc 22:00 khi đi ngang phòng khách. Thuốc làm ông Thịnh buồn ngủ, không phải thứ giết ông."
   },
   {
    "id": "V1-15",
    "star": false,
    "loc": "Hành lang đông",
    "title": "Tủ kính",
    "kind": "Động cơ",
    "text": "Tủ kính ở hành lang đông còn một chỗ trống trên đế gỗ, tấm nhãn đồng ghi \"Bình men lam Chu Đậu, thế kỷ 15\". Chốt tủ có vết cạy cũ đã được đánh xi che lại. Lớp bụi dưới đế bình mỏng hơn hẳn các ngăn khác, như chiếc bình từng bị nhấc ra rồi đặt cái khác vào.",
    "gm": "Bình thật đã bị đánh tráo từ lâu. Cùng mảnh \"Bát Tràng 1993\" chỉ về bí mật của Tư."
   },
   {
    "id": "V1-16",
    "star": false,
    "loc": "Bếp",
    "title": "Hai chiếc chén",
    "kind": "Hỗ trợ",
    "text": "Trên bàn bếp có ấm nước gần cạn và hai chiếc chén: một chén nước gừng còn vết son môi nhạt, một chén rượu thuốc. Hai chiếc ghế kéo sát nhau cạnh bếp lò. Cây nến trên bàn cháy dở, sáp chảy thành vệt dài.",
    "gm": "Diệp và Tư ngồi cùng nhau trong bếp từ 22:38 đến 22:47, làm chứng cho nhau đúng lúc án mạng xảy ra."
   }
  ],
  "twist": [
   {
    "id": "T-01",
    "star": false,
    "loc": "Thư phòng",
    "title": "Lật thi thể",
    "text": "Khi lật thi thể để đặt lên sofa, mọi người thấy dưới ngực ông Thịnh một chiếc cúc áo bằng sừng màu nâu nhạt, loại 2 lỗ, còn dính vài sợi len màu kem. Tay phải ông nắm chặt.",
    "kind": "Then chốt",
    "gm": "Cúc áo len cardigan của Hiền."
   },
   {
    "id": "T-02",
    "star": false,
    "loc": "Thư phòng",
    "title": "Thư bệnh viện",
    "text": "Trong túi áo gi-lê của ông Thịnh: thư của Bệnh viện Chợ Rẫy, ngày 2/12/1996: \"Ung thư gan giai đoạn cuối, tiên lượng 3 đến 6 tháng.\"",
    "kind": "Động cơ",
    "gm": "Giải thích vì sao ông muốn nói hết sự thật. Hiền không phải người khám cho ông."
   },
   {
    "id": "T-03",
    "star": false,
    "loc": "Thư phòng",
    "title": "Bản nháp di chúc mới",
    "text": "Trong ngăn kéo bàn: \"Quân thừa kế đồn điền, với điều kiện không bán đất trong 10 năm. Lan: căn nhà ở Sài Gòn, không gì thêm. Một phần ba vàng và tiền: cho con gái của Nguyễn Văn Bảy, công nhân đồn điền mất năm 1989, để chuộc lỗi. Tư: 5 cây vàng cho thằng Bin chữa bệnh.\"",
    "kind": "Động cơ",
    "gm": "Bất ngờ cho Diệp và Tư. Lan mất gần hết."
   }
  ],
  "r2": [
   {
    "id": "V2-01",
    "star": true,
    "loc": "Thư phòng",
    "title": "Sổ tay da",
    "text": "Rơi khuất dưới gầm bàn. Trang cuối, nét bút máy: \"24/12. 22h30 — D. Phải nói cho xong, trước khi Quân nghe từ người khác.\"",
    "kind": "Then chốt",
    "gm": "D là \"Doctor\", cách ông Thịnh gọi bác sĩ Hiền. Người chơi dễ nghĩ D là Diệp, nhưng lúc 22:30 Diệp ở cánh tây, 22:35 mới đứng ngoài cửa và nghe thấy giọng đàn ông van xin."
   },
   {
    "id": "V2-02",
    "star": false,
    "loc": "Thư phòng",
    "title": "Mẩu giấy chèn quả lắc",
    "text": "Mở ra là một tờ nháp đánh máy bị vò, cùng nội dung tờ \"Việc sáng 25/12\" nhưng gõ sai vài chữ. Sọt rác thư phòng còn mấy tờ giống hệt.",
    "kind": "Nhiễu",
    "gm": "Kẻ chỉnh đồng hồ dùng giấy có sẵn tại chỗ. Dễ khiến người chơi nghi Diệp."
   },
   {
    "id": "V2-03",
    "star": false,
    "loc": "Thư phòng",
    "title": "Phong bì vàng",
    "text": "Báo cáo thám tử: bà Lan thường xuyên gặp anh Khoa, nhạc công ở Sài Gòn; ba năm qua chuyển cho anh ta khoảng 40 cây vàng.",
    "kind": "Động cơ",
    "gm": "Bí mật của Lan."
   },
   {
    "id": "V2-04",
    "star": false,
    "loc": "Thư phòng",
    "title": "Phong bì nâu",
    "text": "Ghi \"Cầu Đất 1989\". Danh sách 7 công nhân ngộ độc sau đợt phun thuốc tháng 8/1989, một người chết: Nguyễn Văn Bảy. Kèm bản sao giấy chứng tử ghi \"sốt rét\", chữ ký: BS Đỗ Văn Hiền.",
    "kind": "Động cơ",
    "gm": "Nối Hiền với chuyện 1989, cho thấy ông Thịnh nắm thóp Hiền."
   },
   {
    "id": "V2-05",
    "star": false,
    "loc": "Phòng Quân",
    "title": "Giày và áo khoác",
    "text": "Dưới gầm giường: đôi giày da cỡ 42 ướt sũng, đế bám bùn đỏ. Áo khoác dạ nâu treo trên ghế, ướt, đủ cúc (cúc sừng 4 lỗ). Đồng hồ đeo tay trên bàn, dây mòn theo kiểu đeo tay phải.",
    "kind": "Hỗ trợ",
    "gm": "Quân ra vườn. Cúc 4 lỗ khác cúc ở T-01. Đeo đồng hồ tay phải: thuận tay trái."
   },
   {
    "id": "V2-06",
    "star": false,
    "loc": "Phòng Quân",
    "title": "Giấy ủy quyền",
    "text": "Giấy ủy quyền bán 20 ha đất ở Cầu Đất ngày 10/12/1996, ký tên Lương Bá Thịnh, nét chữ ký nghiêng khác thường. Kèm mảnh giấy: \"Hai Sẹo: 60 cây. Hạn cuối Tết.\"",
    "kind": "Động cơ",
    "gm": "Bí mật của Quân."
   },
   {
    "id": "V2-07",
    "star": false,
    "loc": "Phòng Lan",
    "title": "Vỉ thuốc và thư",
    "text": "Vỉ Diazepam 5 mg, đơn của BS Đỗ Văn Hiền, vỉ mới mở hôm qua đã mất 3 viên. Thư viết dở: \"Anh Khoa yêu, sau Tết em sẽ rời khỏi ngôi nhà này. Chỉ cần lấy lại được cái phong bì...\"",
    "kind": "Động cơ",
    "gm": "1 viên đêm qua, 2 viên tối nay."
   },
   {
    "id": "V2-08",
    "star": false,
    "loc": "Phòng Hiền",
    "title": "Lò sưởi nhỏ",
    "text": "Tro giấy còn hơi ấm. Một mảnh chưa cháy hết: \"...bà Ngân... tiêm... gấp mười lần liều...\" và \"...3/1986...\", cạnh đó là một góc phong bì màu xanh.",
    "kind": "Then chốt",
    "gm": "Phong bì xanh bị lấy từ két đã được đốt ở đây."
   },
   {
    "id": "V2-09",
    "star": false,
    "loc": "Hành lang tầng 2",
    "title": "Tủ khăn đầu cầu thang",
    "text": "Tủ đựng chăn khăn ở đầu cầu thang phụ, cả tầng hai dùng chung. Chồng khăn trải giường dưới đáy bị xáo tung như có ai vừa lôi vật gì ra. Kẹt ở bản lề cánh tủ có một sợi len màu kem, và một vệt nâu nhỏ trên chiếc khăn dưới cùng.",
    "kind": "Hỗ trợ",
    "gm": "Áo len của Hiền từng được giấu tạm ở đây sau 22:48. Lúc 23:10 Diệp đi lấy nến thì thấy và mang đi."
   },
   {
    "id": "V2-10",
    "star": false,
    "loc": "Phòng Diệp",
    "title": "Ảnh và giấy tờ",
    "text": "Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\". Đèn pin và đôi găng tay vải để sẵn. Trên lưng ghế vắt một chiếc áo len cardigan màu kem cỡ nhỏ, cúc sừng 2 lỗ, đủ cả năm cúc, khô và sạch. Dưới gầm giường, trong chiếc vali mây khép hờ, có một chiếc áo len cardigan màu kem khác bọc trong khăn quàng: cỡ lớn kiểu đàn ông, thiếu cúc thứ ba từ trên xuống, các cúc còn lại bằng sừng 2 lỗ, vạt phải có vết nâu sẫm đã bị chà nước. Trong cổ áo thêu một chữ D nhỏ bằng chỉ nâu.",
    "kind": "Then chốt",
    "gm": "Diệp là con ông Bảy và định mở két. Áo của Diệp là chiếc cỡ nhỏ còn đủ cúc. Chiếc cỡ lớn thiếu cúc là áo Hiền: Diệp thấy trong tủ khăn lúc 23:10, đoán ra hung thủ và giấu đi. Diệp là đồng phạm che giấu, không giết người. Chữ D là \"Doctor\". Khớp với cúc ở T-01."
   },
   {
    "id": "V2-11",
    "star": false,
    "loc": "Phòng Tư",
    "title": "Biên nhận",
    "text": "Biên nhận viết tay: \"Nhận bình men lam Chu Đậu, 18 cây vàng, 6/1994.\" Kèm giấy ra viện Bệnh viện Nhi Đồng 1 của bé Mai Văn Bin, mổ tim tháng 7/1994.",
    "kind": "Động cơ",
    "gm": "Bí mật của Tư."
   },
   {
    "id": "V2-12",
    "star": true,
    "loc": "Hành lang tầng 2",
    "title": "Vị trí các phòng",
    "text": "Cửa phòng bà Lan và phòng khách của bác sĩ Hiền đối diện nhau, cách đầu cầu thang phụ ba bước. Sàn gỗ thông cũ, bước lên là kêu cót két. Ngồi trong phòng bà Lan nghe rõ ai đi lại ngoài hành lang.",
    "kind": "Hỗ trợ",
    "gm": "Củng cố lời khai của Lan về tiếng bước chân 22:25 và 22:50."
   }
  ]
 },
 "phases": [
  {
   "key": "intro",
   "name": "Mở màn",
   "minutes": 6,
   "ambience": "storm",
   "scene": "Biệt thự Hoa Sứ, 23:30",
   "narrate": "intro",
   "help": "Nghe quản trò kể lại đêm hôm ấy. Đọc kỹ luật chơi bên dưới."
  },
  {
   "key": "read",
   "name": "Đọc kịch bản",
   "minutes": 20,
   "ambience": "clock",
   "scene": "Mỗi người một góc tối",
   "narrate": "read",
   "showScript": true,
   "help": "Đọc kỹ kịch bản riêng của bạn. Không nói chuyện. Ghi lại các mốc giờ vào sổ tay."
  },
  {
   "key": "intros",
   "name": "Tự giới thiệu và lời khai",
   "minutes": 15,
   "ambience": "fire",
   "scene": "Phòng khách, bên lò sưởi",
   "narrate": "intros",
   "spotlight": {
    "seconds": 120,
    "startAtRemaining": null,
    "label": "Lời khai"
   },
   "help": "Lần lượt từng người tự giới thiệu và khai mình ở đâu từ 20:30 đến 23:30. Khi đến lượt, bấm 'Tôi nói xong' để chuyển người."
  },
  {
   "key": "search1",
   "name": "Điều tra vòng 1",
   "minutes": 20,
   "ambience": "storm",
   "scene": "Tầng một, dưới ánh nến",
   "narrate": "search1",
   "reveal": "scene",
   "search": {
    "round": "r1",
    "perPlayer": 2,
    "ownRoom": true
   },
   "help": "Mỗi người được 2 lượt lục soát. Chọn một địa điểm để rút thẻ trên cùng."
  },
  {
   "key": "talk1",
   "name": "Thảo luận 1",
   "minutes": 25,
   "ambience": "fire",
   "scene": "Phòng khách",
   "narrate": "talk1",
   "help": "Thảo luận tự do. Bạn có thể nhắn riêng cho một người."
  },
  {
   "key": "search2",
   "name": "Điều tra vòng 2",
   "minutes": 20,
   "ambience": "storm",
   "scene": "Gần 1 giờ sáng",
   "narrate": "search2",
   "reveal": "twist",
   "search": {
    "round": "r2",
    "perPlayer": 2,
    "ownRoom": false
   },
   "revealStarsAtEnd": true,
   "help": "Các phòng riêng và hành lang tầng 2 đã mở. Mỗi người 2 lượt, không được lục phòng của chính mình."
  },
  {
   "key": "talk2",
   "name": "Thảo luận 2 và kết luận",
   "minutes": 25,
   "ambience": "clock",
   "scene": "Trời sắp sáng",
   "narrate": "talk2",
   "hints": true,
   "spotlight": {
    "seconds": 60,
    "startAtRemaining": 300,
    "label": "Kết luận"
   },
   "help": "Thảo luận. Khi còn 5 phút, mỗi người có 1 phút trình bày kết luận. Có thể bấm 'Xin gợi ý' (cần quá nửa bàn đồng ý)."
  },
  {
   "key": "vote",
   "name": "Bỏ phiếu",
   "minutes": 5,
   "ambience": "heart",
   "scene": "Bỏ phiếu kín",
   "narrate": "vote",
   "vote": true,
   "help": "Điền phiếu kín. Kết quả chỉ mở khi mọi người đã nộp hoặc hết giờ."
  },
  {
   "key": "reveal",
   "name": "Công bố và phục bàn",
   "minutes": 0,
   "ambience": "dawn",
   "scene": "Bình minh",
   "narrate": "reveal",
   "final": true,
   "help": "Đáp án, điểm số và câu chuyện thật."
  }
 ],
 "narration": {
  "intro": [
   {
    "sfx": "thunder",
    "vfx": "lightning",
    "pause": 1.2
   },
   {
    "say": "Đà Lạt. Đêm Giáng sinh, hai mươi bốn tháng mười hai, năm một nghìn chín trăm chín mươi sáu.",
    "audio": "intro-1",
    "mood": "slow"
   },
   {
    "say": "Bảy giờ tối, năm người ngồi vào bàn ăn cùng ông Lương Bá Thịnh, chủ đồn điền trà Thịnh Phát, trong biệt thự Hoa Sứ.",
    "audio": "intro-2"
   },
   {
    "sfx": "glass",
    "say": "Giữa bữa, ông gõ ly, và nói ba điều.",
    "audio": "intro-3"
   },
   {
    "voice": "old",
    "say": "Chín giờ sáng mai, luật sư Phạm từ Sài Gòn lên. Tôi sẽ lập di chúc mới.",
    "audio": "intro-4",
    "mood": "old"
   },
   {
    "voice": "old",
    "say": "Trong nhà này, có người đã phản bội tôi. Có những chuyện từ mười năm trước. Quân, con cũng phải được biết. Sáng mai, mọi chuyện sẽ được nói ra.",
    "audio": "intro-5",
    "mood": "old"
   },
   {
    "voice": "old",
    "say": "Tư. Trước mười một giờ đêm nay, mang cái bình Chu Đậu ở tủ kính hành lang vào thư phòng.",
    "audio": "intro-6",
    "mood": "old"
   },
   {
    "say": "Bữa ăn kết thúc trong im lặng. Ông Thịnh vào thư phòng, như mọi tối.",
    "audio": "intro-7",
    "mood": "slow"
   },
   {
    "sfx": "rainUp",
    "say": "Mười giờ mười lăm, mưa trái mùa đổ xuống. Gió rít qua rặng thông.",
    "audio": "intro-8"
   },
   {
    "sfx": "thunder",
    "vfx": "lightning",
    "say": "Mười giờ năm mươi, một cây thông đổ đè đường dây.",
    "audio": "intro-9",
    "mood": "tense"
   },
   {
    "sfx": "powerDown",
    "vfx": "blackout",
    "say": "Cả biệt thự chìm vào bóng tối. Điện thoại bàn câm lặng.",
    "audio": "intro-10",
    "mood": "slow"
   },
   {
    "sfx": "shatter",
    "say": "Mười giờ năm mươi lăm, dưới nhà vang lên một tiếng đồ vỡ.",
    "audio": "intro-11",
    "mood": "tense"
   },
   {
    "pause": 1.5
   },
   {
    "sfx": "scream",
    "vfx": "flash",
    "say": "Mười một giờ ba mươi. Cô Diệp hét lên.",
    "audio": "intro-13",
    "mood": "shock"
   },
   {
    "say": "Ông Thịnh nằm sấp trên sàn thư phòng, trước chiếc két sắt mở hé.",
    "audio": "intro-14",
    "mood": "slow"
   },
   {
    "sfx": "chime1",
    "say": "Chiếc đồng hồ quả lắc trong thư phòng dừng ở mười một giờ mười lăm. Bác sĩ Hiền khám dưới ánh nến, và nói: ông chết khoảng mười lăm đến hai mươi phút trước. Người còn ấm.",
    "audio": "intro-15",
    "mood": "slow"
   },
   {
    "say": "Cây đổ chắn đèo. Công an chỉ lên được khi trời sáng. Trước bình minh, các người phải tìm ra ai đã ra tay.",
    "audio": "intro-16",
    "mood": "slow"
   },
   {
    "pause": 0.8
   },
   {
    "say": "Và kẻ đó... đang ngồi cùng các người.",
    "audio": "intro-18",
    "mood": "whisper"
   }
  ],
  "read": [
   {
    "sfx": "clockStrike",
    "say": "Mỗi người hãy tìm một góc khuất, mở kịch bản của mình ra. Đọc một mình. Không ai được nói chuyện.",
    "audio": "read-0",
    "mood": "slow"
   },
   {
    "say": "Hãy nhớ: bạn được phép nói dối. Nhưng không bao giờ được bịa nội dung một manh mối đã công khai.",
    "audio": "read-1",
    "mood": "whisper"
   }
  ],
  "intros": [
   {
    "sfx": "fireCrackle",
    "say": "Mọi người tụ lại bên lò sưởi. Ngọn nến chập chờn. Lần lượt từng người, hãy nói mình là ai, và từ tám giờ rưỡi tới mười một giờ rưỡi, mình đã ở đâu.",
    "audio": "intros-0"
   }
  ],
  "search1": [
   {
    "sfx": "thunder",
    "vfx": "lightning",
    "say": "Theo lời bác sĩ Hiền, ông Thịnh chết lúc mười một giờ mười lăm.",
    "audio": "search1-0",
    "mood": "slow"
   },
   {
    "say": "Công an sẽ tới khi trời sáng. Trước đó, các người có thể khám xét căn nhà. Ba điều đầu tiên, ai bước vào thư phòng cũng thấy.",
    "audio": "search1-1"
   },
   {
    "sfx": "paper",
    "say": "Thi thể. Chiếc đồng hồ quả lắc. Và ngọn đèn dầu trên bàn. Thẻ hiện trường đã được mở cho cả bàn.",
    "audio": "search1-2"
   },
   {
    "say": "Mỗi người được lục soát hai lần, ở thư phòng, hành lang đông, ngoài vườn, phòng khách hoặc nhà bếp.",
    "audio": "search1-3"
   }
  ],
  "talk1": [
   {
    "sfx": "clockStrike",
    "say": "Hết giờ khám xét. Hãy ngồi lại với nhau. Ai đang nói thật, ai đang che giấu điều gì?",
    "audio": "talk1-0",
    "mood": "tense"
   }
  ],
  "search2": [
   {
    "sfx": "wind",
    "say": "Gần một giờ sáng. Mọi người quyết định lật thi thể, để đặt ông lên sofa cho tử tế.",
    "audio": "search2-0",
    "mood": "slow"
   },
   {
    "sfx": "sting",
    "vfx": "flash",
    "say": "Và khi đó, dưới ngực ông Thịnh, có một thứ rơi ra.",
    "audio": "search2-1",
    "mood": "whisper"
   },
   {
    "sfx": "paper",
    "say": "Ba thẻ mới đã được mở cho cả bàn: thứ dưới ngực nạn nhân, lá thư trong túi áo, và bản nháp di chúc trong ngăn kéo.",
    "audio": "search2-2"
   },
   {
    "sfx": "doorCreak",
    "say": "Các phòng riêng trên tầng hai giờ đã mở. Mỗi người hai lượt. Không ai được lục phòng của chính mình.",
    "audio": "search2-3"
   }
  ],
  "talk2": [
   {
    "sfx": "clockStrike",
    "say": "Trời sắp sáng. Đây là lần thảo luận cuối cùng. Khi còn năm phút, mỗi người sẽ có một phút để nói ra kết luận của mình.",
    "audio": "talk2-0"
   }
  ],
  "vote": [
   {
    "sfx": "heartbeat",
    "say": "Đến lúc bỏ phiếu. Mỗi người một lá phiếu kín. Ai đã giết ông Lương Bá Thịnh?",
    "audio": "vote-0",
    "mood": "slow"
   }
  ],
  "reveal": [
   {
    "sfx": "dawn",
    "say": "Trời đã sáng. Tiếng xe công an vọng lên từ con đèo.",
    "audio": "reveal-0",
    "mood": "calm"
   }
  ]
 },
 "hints": [
  "Đồng hồ dừng vì bị chèn giấy. Ai được lợi nếu mọi người tin giờ chết là 23:15?",
  "Có ai nghe chuông 11 giờ không?"
 ],
 "ballot": {
  "culprit": {
   "label": "Ai là hung thủ?",
   "answer": "NV3"
  },
  "time": {
   "label": "Ông Thịnh chết trước hay sau lúc mất điện 22:50?",
   "options": [
    {
     "id": "before",
     "text": "Trước 22:50"
    },
    {
     "id": "after",
     "text": "Sau 22:50"
    }
   ],
   "answer": "before",
   "scoreText": "Đúng thời điểm (trước 22:50)"
  },
  "motive": {
   "label": "Động cơ của hung thủ là gì?",
   "options": [
    {
     "id": "m1986",
     "text": "Che giấu cái chết của bà Ngân năm 1986"
    },
    {
     "id": "money",
     "text": "Giành tài sản trước khi di chúc mới được lập"
    },
    {
     "id": "m1989",
     "text": "Trả thù cho cái chết của công nhân năm 1989"
    },
    {
     "id": "affair",
     "text": "Ngăn bí mật ngoại tình và tiền bạc bị lộ"
    }
   ],
   "answer": "m1986"
  }
 },
 "scoring": {
  "innocent": {
   "culprit": 3,
   "time": 1,
   "motive": 1
  },
  "missions": {
   "NV1": [
    {
     "type": "cardHidden",
     "card": "V2-06",
     "pts": 2,
     "text": "Giữ kín được giấy ủy quyền bán đất giả chữ ký"
    },
    {
     "type": "notTopVoted",
     "who": "NV1",
     "pts": 1,
     "text": "Quân không bị nhiều phiếu nhất"
    }
   ],
   "NV2": [
    {
     "type": "cardHidden",
     "card": "V2-03",
     "pts": 2,
     "text": "Giữ kín được báo cáo thám tử trong phong bì vàng"
    },
    {
     "type": "notTopVoted",
     "who": "NV2",
     "pts": 1,
     "text": "Bà Lan không bị nhiều phiếu nhất"
    }
   ],
   "NV3": [
    {
     "type": "notTopVoted",
     "who": "NV3",
     "pts": 5,
     "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"
    },
    {
     "type": "majority",
     "q": "time",
     "value": "after",
     "pts": 2,
     "text": "Đa số tin ông Thịnh chết sau 22:50"
    },
    {
     "type": "cardHidden",
     "card": "V2-08",
     "pts": 1,
     "text": "Giữ kín được mảnh giấy cháy dở trong lò sưởi"
    }
   ],
   "NV4": [
    {
     "type": "notTopVoted",
     "who": "NV3",
     "pts": 3,
     "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"
    },
    {
     "type": "holdsCard",
     "card": "V2-04",
     "pts": 2,
     "text": "Cuối ván đang giữ phong bì nâu"
    },
    {
     "type": "cardHidden",
     "card": "V2-10",
     "pts": 1,
     "text": "Giữ kín được ảnh ba, giấy khai sinh và chiếc áo len"
    }
   ],
   "NV5": [
    {
     "type": "cardHidden",
     "card": "V2-11",
     "pts": 2,
     "text": "Giữ kín được biên nhận bán bình"
    },
    {
     "type": "notTopVoted",
     "who": "NV1",
     "pts": 1,
     "text": "Cậu Quân không bị nhiều phiếu nhất"
    }
   ]
  }
 },
 "solution": {
  "summary": "Hung thủ là bác sĩ Đỗ Văn Hiền. Ông đánh chết ông Thịnh lúc khoảng 22:40, không phải 23:15, rồi chỉnh đồng hồ quả lắc để tạo giờ chết giả vào lúc mình đang ngồi cạnh bà Lan, nhằm chôn vùi chuyện ông say rượu tiêm nhầm thuốc làm chết bà Ngân năm 1986.",
  "chain": [
   [
    "Giờ 23:15 là giả",
    "Quả lắc bị chèn giấy, đồng hồ không đổ (V1-02). Đồng hồ chạy đúng và đánh chuông mỗi giờ (V1-13), nhưng lúc 23:00 cả nhà ngồi ở phòng khách mà không ai nghe chuông. Vậy đồng hồ đã dừng trước 23:00."
   ],
   [
    "Ai được lợi từ giờ giả",
    "Chỉ Lan và Hiền có chứng cớ ngoại phạm chắc chắn lúc 23:15. Hiền còn nói to giờ hai lần và là người tuyên bố giờ chết khớp với đồng hồ."
   ],
   [
    "Giờ chết thật 22:37 đến 22:50",
    "22:37 ông Thịnh còn nói (lời Diệp). Khoảng 22:40 có người đứng sau lưng ông (lời Quân). Đèn dầu chưa thắp (V1-03), 22:55 khe cửa tối và không ai trả lời (lời Tư). Cốc trà còn ba phần tư (V1-04) nên ông không ngủ vì thuốc."
   ],
   [
    "Loại trừ",
    "Diệp và Tư ở cùng nhau trong bếp 22:38 đến 22:47. Quân ở ngoài vườn, cửa sổ cài trong (V1-10), và Quân thuận tay trái (V2-05) trong khi vết thương do người thuận tay phải (V1-01). Giọng đàn ông, áo sáng màu: loại Lan. Còn lại Hiền."
   ],
   [
    "Xác nhận Hiền",
    "Cúc áo len kem trong tay nạn nhân (T-01) khớp chiếc áo len cỡ lớn thiếu cúc trong vali của Diệp (V2-10). Đó không phải áo của Diệp: áo của cô là chiếc cỡ nhỏ còn đủ cúc, và cô có chú Tư làm chứng lúc án mạng. Hiền giấu áo tạm trong tủ khăn tầng 2 (V2-09, sợi len ở bản lề); 23:10 Diệp đi lấy nến thì thấy, đoán ra hung thủ và lặng lẽ giấu đi, vì hận ông Thịnh và muốn giữ chiếc áo để ép Hiền khai chuyện 1989. Chữ D trên áo và trong sổ tay (V2-01) là \"Doctor\". Người mặc len kem rồi thay sang gi-lê xám trước 22:58 là Hiền (lời Quân, Lan, Tư). Vết máu trên cầu thang phụ (V1-09) và tiếng bước chân 22:25, 22:50 trước phòng Lan (V2-12)."
   ],
   [
    "Động cơ",
    "Tro phong bì xanh về chuyện bà Ngân 1986 trong lò sưởi phòng Hiền (V2-08). Ông Thịnh sắp chết vì ung thư và định nói hết vào 10:00 sáng mai (T-02, V1-06)."
   ]
  ],
  "epilogue": [
   {
    "who": "NV5",
    "say": "Chú Tư. Ba mươi hai năm trung thành, một lần trộm. Chú bán chiếc bình Chu Đậu để cứu đứa cháu bị bệnh tim, rồi đập vỡ chiếc bình giả lúc mười giờ năm mươi lăm. Nhưng trong bản di chúc mới, ông Thịnh để lại năm cây vàng, cho thằng Bin chữa bệnh. Ông chủ đã biết. Và đã tha thứ.",
    "audio": "epi-0",
    "mood": "calm"
   },
   {
    "who": "NV2",
    "say": "Bà Lan. Người tình ở Sài Gòn, bốn mươi cây vàng, và một gói thuốc ngủ trong cốc trà gừng. Bà chỉ muốn chồng ngủ say để lấy lại phong bì vàng. Nhưng khi bà gạt đi, anh Thịnh chắc ngủ rồi, đừng làm phiền, bà đã vô tình giữ cánh cửa thư phòng đóng lại cho kẻ giết người.",
    "audio": "epi-1",
    "mood": "calm"
   },
   {
    "who": "NV1",
    "say": "Quân. Nợ cờ bạc, một chữ ký giả, và một cuộc hẹn dưới mưa ở cổng sau. Trên đường về, anh đã đứng dưới cửa sổ thư phòng, và nhìn thấy kẻ giết cha mình qua khe rèm. Anh đã không gõ cửa sổ.",
    "audio": "epi-2",
    "mood": "calm"
   },
   {
    "who": "NV4",
    "say": "Cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Cô vào nhà kẻ thù để tìm một tờ giấy. Nhưng ông Thịnh biết cô là ai từ lâu. Bản di chúc mới để lại cho cô một phần ba tài sản. Để chuộc lỗi. Và đêm ấy, cô đã giữ chiếc áo của kẻ giết người dưới đáy vali, vì người chết là kẻ cô hận nhất.",
    "audio": "epi-3",
    "mood": "calm"
   },
   {
    "who": "NV3",
    "say": "Và bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Mười năm sau, khi người bạn sắp chết vì ung thư muốn nói ra sự thật, ông nhặt chiếc chặn giấy hình con nghê. Rồi ông vặn kim đồng hồ tới mười một giờ mười lăm, ngồi xuống bên bà Lan, và nói to giờ. Người khám nghiệm tử thi, và đưa ra giờ chết, chính là kẻ giết người.",
    "audio": "epi-4",
    "mood": "slow"
   }
  ],
  "debrief": [
   "Đâu là manh mối bạn đã bỏ qua?",
   "Lời khai nào bạn giấu mà nếu nói ra sớm sẽ phá án nhanh hơn? (Thường là Quân và Diệp: bí mật của họ giữ lại hai mảnh then chốt.)"
  ]
 },
 "variants": {
  "HSVIP1": {
   "title": "Đêm cuối ở biệt thự Hoa Sứ · Hồ sơ mở lại",
   "narration": {
    "intro": [
     {
      "sfx": "clockStrike",
      "say": "Có người trong các người đã từng ngồi bên lò sưởi này. Đã từng nghe chiếc đồng hồ dừng ở mười một giờ mười lăm.",
      "audio": "vip-intro-a",
      "mood": "whisper"
     },
     {
      "say": "Các người tưởng mình đã biết chuyện gì xảy ra đêm ấy. Hồ sơ này được mở lại. Đừng tin vào trí nhớ của mình.",
      "audio": "vip-intro-b",
      "mood": "slow"
     },
     {
      "pause": 1.0
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "pause": 1.2
     },
     {
      "say": "Đà Lạt. Đêm Giáng sinh, hai mươi bốn tháng mười hai, năm một nghìn chín trăm chín mươi sáu.",
      "audio": "intro-1",
      "mood": "slow"
     },
     {
      "say": "Bảy giờ tối, năm người ngồi vào bàn ăn cùng ông Lương Bá Thịnh, chủ đồn điền trà Thịnh Phát, trong biệt thự Hoa Sứ.",
      "audio": "intro-2"
     },
     {
      "sfx": "glass",
      "say": "Giữa bữa, ông gõ ly, và nói ba điều.",
      "audio": "intro-3"
     },
     {
      "voice": "old",
      "say": "Chín giờ sáng mai, luật sư Phạm từ Sài Gòn lên. Tôi sẽ lập di chúc mới.",
      "audio": "intro-4",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Trong nhà này, có người đã phản bội tôi. Có những chuyện từ mười năm trước. Quân, con cũng phải được biết. Sáng mai, mọi chuyện sẽ được nói ra.",
      "audio": "intro-5",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Tư. Trước mười một giờ đêm nay, mang cái bình Chu Đậu ở tủ kính hành lang vào thư phòng.",
      "audio": "intro-6",
      "mood": "old"
     },
     {
      "say": "Bữa ăn kết thúc trong im lặng. Ông Thịnh vào thư phòng, như mọi tối.",
      "audio": "intro-7",
      "mood": "slow"
     },
     {
      "sfx": "rainUp",
      "say": "Mười giờ mười lăm, mưa trái mùa đổ xuống. Gió rít qua rặng thông.",
      "audio": "intro-8"
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Mười giờ năm mươi, một cây thông đổ đè đường dây.",
      "audio": "intro-9",
      "mood": "tense"
     },
     {
      "sfx": "powerDown",
      "vfx": "blackout",
      "say": "Cả biệt thự chìm vào bóng tối. Điện thoại bàn câm lặng.",
      "audio": "intro-10",
      "mood": "slow"
     },
     {
      "sfx": "shatter",
      "say": "Mười giờ năm mươi lăm, dưới nhà vang lên một tiếng đồ vỡ.",
      "audio": "intro-11",
      "mood": "tense"
     },
     {
      "pause": 1.5
     },
     {
      "sfx": "scream",
      "vfx": "flash",
      "say": "Mười một giờ ba mươi. Cô Diệp hét lên.",
      "audio": "intro-13",
      "mood": "shock"
     },
     {
      "say": "Ông Thịnh nằm sấp trên sàn thư phòng, trước chiếc két sắt mở hé.",
      "audio": "intro-14",
      "mood": "slow"
     },
     {
      "sfx": "chime1",
      "say": "Chiếc đồng hồ quả lắc trong thư phòng dừng ở mười một giờ mười lăm. Bác sĩ Hiền khám dưới ánh nến, và nói: ông chết khoảng mười lăm đến hai mươi phút trước. Người còn ấm.",
      "audio": "intro-15",
      "mood": "slow"
     },
     {
      "say": "Cây đổ chắn đèo. Công an chỉ lên được khi trời sáng. Trước bình minh, các người phải tìm ra ai đã ra tay.",
      "audio": "intro-16",
      "mood": "slow"
     },
     {
      "pause": 0.8
     },
     {
      "say": "Và kẻ đó... đang ngồi cùng các người.",
      "audio": "intro-18",
      "mood": "whisper"
     }
    ],
    "read": [
     {
      "sfx": "clockStrike",
      "say": "Mỗi người hãy tìm một góc khuất, mở kịch bản của mình ra. Đọc một mình. Không ai được nói chuyện.",
      "audio": "read-0",
      "mood": "slow"
     },
     {
      "say": "Hãy nhớ: bạn được phép nói dối. Nhưng không bao giờ được bịa nội dung một manh mối đã công khai.",
      "audio": "read-1",
      "mood": "whisper"
     }
    ],
    "intros": [
     {
      "sfx": "fireCrackle",
      "say": "Mọi người tụ lại bên lò sưởi. Ngọn nến chập chờn. Lần lượt từng người, hãy nói mình là ai, và từ tám giờ rưỡi tới mười một giờ rưỡi, mình đã ở đâu.",
      "audio": "intros-0"
     }
    ],
    "search1": [
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Theo lời bác sĩ Hiền, ông Thịnh chết lúc mười một giờ mười lăm.",
      "audio": "search1-0",
      "mood": "slow"
     },
     {
      "say": "Công an sẽ tới khi trời sáng. Trước đó, các người có thể khám xét căn nhà. Ba điều đầu tiên, ai bước vào thư phòng cũng thấy.",
      "audio": "search1-1"
     },
     {
      "sfx": "paper",
      "say": "Thi thể. Chiếc đồng hồ quả lắc. Và ngọn đèn dầu trên bàn. Thẻ hiện trường đã được mở cho cả bàn.",
      "audio": "search1-2"
     },
     {
      "say": "Mỗi người được lục soát hai lần, ở thư phòng, hành lang đông, ngoài vườn, phòng khách hoặc nhà bếp.",
      "audio": "search1-3"
     }
    ],
    "talk1": [
     {
      "sfx": "clockStrike",
      "say": "Hết giờ khám xét. Hãy ngồi lại với nhau. Ai đang nói thật, ai đang che giấu điều gì?",
      "audio": "talk1-0",
      "mood": "tense"
     }
    ],
    "search2": [
     {
      "sfx": "wind",
      "say": "Gần một giờ sáng. Mọi người quyết định lật thi thể, để đặt ông lên sofa cho tử tế.",
      "audio": "search2-0",
      "mood": "slow"
     },
     {
      "sfx": "sting",
      "vfx": "flash",
      "say": "Và khi đó, dưới ngực ông Thịnh, có một thứ rơi ra.",
      "audio": "search2-1",
      "mood": "whisper"
     },
     {
      "sfx": "paper",
      "say": "Ba thẻ mới đã được mở cho cả bàn: thứ dưới ngực nạn nhân, lá thư trong túi áo, và bản nháp di chúc trong ngăn kéo.",
      "audio": "search2-2"
     },
     {
      "sfx": "doorCreak",
      "say": "Các phòng riêng trên tầng hai giờ đã mở. Mỗi người hai lượt. Không ai được lục phòng của chính mình.",
      "audio": "search2-3"
     }
    ],
    "talk2": [
     {
      "sfx": "clockStrike",
      "say": "Trời sắp sáng. Đây là lần thảo luận cuối cùng. Khi còn năm phút, mỗi người sẽ có một phút để nói ra kết luận của mình.",
      "audio": "talk2-0"
     }
    ],
    "vote": [
     {
      "sfx": "heartbeat",
      "say": "Đến lúc bỏ phiếu. Mỗi người một lá phiếu kín. Ai đã giết ông Lương Bá Thịnh?",
      "audio": "vote-0",
      "mood": "slow"
     }
    ],
    "reveal": [
     {
      "sfx": "dawn",
      "say": "Trời đã sáng. Tiếng xe công an vọng lên từ con đèo.",
      "audio": "reveal-0",
      "mood": "calm"
     }
    ]
   },
   "imgOwn": [
    "T-01",
    "V2-08",
    "V2-09",
    "V2-13"
   ],
   "characters": [
    {
     "id": "NV1",
     "name": "Lương Minh Quân",
     "short": "Quân",
     "age": 35,
     "gender": "nam",
     "role": "Con trai duy nhất của ông Thịnh",
     "look": "Áo khoác dạ nâu",
     "room": "Phòng Quân",
     "color": "#b9894f",
     "story": [
      "Tôi là Lương Minh Quân, ba mươi lăm tuổi, đứa con trai duy nhất của Lương Bá Thịnh. Người ta nhìn vào thì thấy một cậu ấm sắp thừa kế cả một đồn điền trà. Không ai thấy một thằng con lớn lên dưới cái bóng của người cha không bao giờ hài lòng, kể cả với bàn tay trái tôi dùng để cầm đũa. Ông từng trói tay trái tôi vào lưng ghế suốt một mùa hè để bắt tôi viết tay phải. Tôi vẫn thuận tay trái. Có lẽ đó là lần duy nhất tôi thắng ông.",
      "Mẹ tôi, bà Ngân, mất tháng 3 năm 1986, năm tôi hai mươi lăm tuổi. Giấy chứng tử ghi nhồi máu cơ tim, do chú Hiền ký. Chú Hiền là bạn thân của cha, cũng là người lớn duy nhất trong nhà này từng ngồi nghe tôi nói. Mẹ mất chưa đầy hai năm, cha cưới bà Lan, một ca sĩ phòng trà chỉ hơn tôi bảy tuổi. Tôi chưa bao giờ gọi bà ta là mẹ, và tôi tin bà ta cưới cha vì tiền. Chú Tư, người quản gia, là người đã nuôi tôi từ lúc còn đỏ hỏn. Còn cô thư ký Diệp mới vào làm tám tháng thì kín như bưng. Tôi từng buông vài câu đùa với cô, cô nhìn tôi như nhìn người lạ.",
      "Tôi biết người ta nói gì về mình: học kinh tế bỏ dở, làm ăn ở Sài Gòn thua lỗ, rồi sa vào bài bạc. Họ nói đúng. Có điều họ không biết tôi đã lún sâu tới đâu. Tôi nợ Hai Sẹo, chủ sòng ở Sài Gòn, sáu mươi cây vàng. Người của Hai Sẹo không đòi nợ bằng giấy tờ. Tháng trước, đường cùng, tôi làm cái việc mà đến giờ nghĩ lại vẫn còn run tay: tôi giả chữ ký của cha trên giấy ủy quyền bán hai mươi héc-ta đất trà ở Cầu Đất. Người mua đã đặt cọc ba mươi cây, tôi đem trả bớt nợ. Ngày 26 họ lên xem đất. Nếu cha biết trước ngày đó, ông sẽ không la mắng đâu. Ông sẽ gọi công an, và tôi sẽ đi tù vì tội giả mạo giấy tờ. Vì vậy chuyện này tôi phải giấu bằng mọi giá. Nói ra bây giờ, khi cha vừa chết, thì tôi chẳng khác gì tự đeo bảng \"tôi có động cơ giết người\" lên cổ.",
      "Bữa tối nay cha gõ ly và tuyên bố mai lập di chúc mới. Ông nói trong nhà có kẻ phản bội, có những chuyện từ mười năm trước mà \"Quân, con cũng phải được biết\". Tôi ngồi chết lặng. Tôi chắc chắn ông đã biết chuyện đất, còn \"chuyện mười năm trước\" thì tôi không hiểu ông ám chỉ điều gì.",
      "Ăn xong, khoảng 20:30, tôi ngồi đánh cờ tướng với chú Hiền ở phòng khách. Chú mặc chiếc áo len màu kem quen thuộc nhưng đi cờ lơ đễnh, tay cầm quân hơi run, thua tôi liền hai ván. Đến 21:30 chú bảo mệt rồi lên phòng. Tôi ngồi lại uống rượu một mình. 21:45 tôi lấy hết can đảm vào thư phòng xin cha ba mươi cây vàng để khất nợ. Cha đập bàn, hét to tới mức chắc cả nhà đều nghe: \"Mày sẽ không có một xu!\" Lúc ông quay lưng đi, tôi làm một việc hèn hạ: tôi nhét cây bút máy Parker vàng trên bàn của ông vào túi. Tôi cần một thứ làm tin với người của Hai Sẹo. 21:55 tôi đóng sầm cửa đi ra.",
      "Tôi quay về phòng khách uống tiếp. Lúc chuông đồng hồ thư phòng điểm 10 giờ, tôi thấy bà Lan bưng một cốc nước nóng đi về phía thư phòng. Khoảng 22:10 bà quay ra, đi thẳng lên lầu, mặt căng như dây đàn. Hai mươi phút sau, khi mưa đã trút xuống, tôi lẻn ra bằng cửa sau bếp, cánh cửa kẹt kêu một tiếng làm tôi giật mình, rồi đội mưa ra cổng sau. Từ 22:25 đến 22:35 tôi đứng dưới mưa với tay chân của Hai Sẹo. Tôi đưa hắn cây bút, van xin khất nợ đến Tết. Hắn cười khẩy, nổ xe máy bỏ đi.",
      "Trên đường về, khoảng 22:38 đến 22:41, tôi dừng lại dưới cửa sổ thư phòng. Tôi sợ cha phát hiện mất bút, muốn biết ông còn thức không. Qua khe rèm, đèn trong phòng vẫn sáng. Cha đang cúi xuống trước két sắt, và ngay sau lưng ông có một bóng người đứng sát, dáng mảnh, khoác thứ gì sáng màu trùm qua vai. Kính mờ hơi nước, mưa táp vào mặt, tôi không thấy rõ ai. Tôi chỉ nghĩ cha đang bàn chuyện với ai đó rồi vội bỏ đi. Đến giờ tôi vẫn tự hỏi, giá lúc ấy tôi gõ cửa sổ thì sao. Nhưng nếu kể ra điều này, tôi sẽ phải giải thích vì sao lại có mặt ngoài vườn giữa đêm mưa, và câu chuyện sẽ kéo đến cây bút, đến Hai Sẹo, đến tờ giấy ủy quyền.",
      "22:45 tôi vào bếp bằng cửa sau, ướt sũng, giày bê bết bùn. Chú Tư và cô Diệp đang ngồi trong bếp. Tôi xin chú Tư đừng nói với ai, chú gật đầu như mọi lần chú bao che cho tôi từ hồi bé. 22:47 tôi lên phòng bằng cầu thang chính, thay quần áo, nhét đôi giày dưới gầm giường. 22:50 điện tắt phụt. 22:55 dưới nhà có tiếng đồ vỡ rất lớn.",
      "Tôi xuống phòng khách lúc 23:00. Chú Hiền đã ngồi đó, vẫn chiếc áo len kem, mặt xám ngoét. Bà Lan, chú Tư và cô Diệp cũng có mặt. Bà Lan không còn khoác chiếc khăn choàng len màu kem bà quấn suốt bữa tối, chỉ còn tấm áo dài nhung, tóc hơi rối, người thơm nồng mùi nước hoa hồng như vừa xức lại. Chú Tư nói lỡ tay làm vỡ bình trước cửa thư phòng. Bà Lan vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Khoảng 23:05 bà nhờ tôi ra nhà xe nổ máy phát điện. Tôi ở đó một mình đến 23:25, máy hết dầu, không nổ. Tôi quay lại phòng khách được vài phút thì nghe cô Diệp hét lên ở thư phòng.",
      "Tôi không giết cha. Tôi hận ông, nhưng tôi không giết ông. Đêm nay tôi phải tìm ra ai đã làm, đồng thời giữ cho cái giá treo cổ mang tên tờ giấy ủy quyền không rơi xuống đầu mình."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ba tôi (+3 điểm).",
      "Giấu chuyện tôi giả chữ ký ba để bán 20 ha đất ở Cầu Đất. Tờ giấy ủy quyền đó cùng mảnh giấy nợ \"Hai Sẹo: 60 cây\" đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV2",
     "name": "Hà Thu Lan",
     "short": "Bà Lan",
     "age": 42,
     "gender": "nữ",
     "role": "Vợ kế, cưới năm 1988",
     "look": "Áo dài nhung đỏ đô, khăn choàng len kem",
     "room": "Phòng Lan",
     "color": "#a8323e",
     "story": [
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
     ],
     "missionsText": [
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
      "Khi bỏ phiếu, đa số mọi người tin rằng anh Thịnh chết sau lúc mất điện 22:50 (+2 điểm).",
      "Giữ kín căn phòng của tôi: tro phong bì vàng trong lò sưởi nhỏ và chiếc khăn choàng rách dưới đáy tủ áo. Ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
     ],
     "culprit": true
    },
    {
     "id": "NV3",
     "name": "Đỗ Văn Hiền",
     "short": "Bác sĩ Hiền",
     "age": 61,
     "gender": "nam",
     "role": "Bạn thân, bác sĩ riêng của gia đình 25 năm",
     "look": "Sơ mi kẻ, khoác áo len cardigan kem",
     "room": "Phòng Hiền",
     "color": "#cfc3a3",
     "story": [
      "Tôi là Đỗ Văn Hiền, sáu mươi mốt tuổi, bác sĩ. Cả vùng Đà Lạt này gọi tôi là \"ông bác sĩ hiền\", vừa theo tên, vừa theo tính. Hai mươi lăm năm tôi là bác sĩ riêng của nhà họ Lương. Tôi và Thịnh là bạn học từ thời còn đi chân đất. Vợ tôi mất đã lâu, tôi không có con, nên thằng Quân với tôi chẳng khác gì con ruột. Chính vì thế mà cái tội của tôi với nó mới nặng đến vậy.",
      "Tháng 3 năm 1986, bà Ngân, mẹ thằng Quân, lên cơn hen nặng giữa đêm. Tối hôm đó tôi đã uống rượu. Tôi vẫn đến, vẫn tiêm, và tôi tiêm nhầm liều gấp mười. Chị ấy đi trước khi trời sáng. Tôi ký giấy chứng tử ghi nhồi máu cơ tim bằng chính bàn tay đã cầm ống tiêm. Thịnh biết hết. Anh ta không tố cáo tôi, anh ta giữ lấy nó. Mười năm nay, hễ Thịnh cần một chữ ký bác sĩ là tôi phải ký. Năm 1989, một công nhân phun thuốc tên Nguyễn Văn Bảy chết vì ngộ độc thuốc trừ sâu ở đồn điền, và tôi đã ký tờ giấy ghi \"sốt rét\". Toàn bộ chuyện năm 1986 Thịnh cất trong một phong bì màu xanh, khóa trong két sắt thư phòng.",
      "Nếu sự thật lộ ra, ba mươi năm làm nghề của tôi sẽ chỉ còn lại một dòng: kẻ say rượu giết người rồi làm giấy tờ giả. Và thằng Quân, đứa duy nhất còn gọi tôi bằng hai tiếng \"chú Hiền\" bằng cả tấm lòng, sẽ biết người nó tin nhất đã giết mẹ nó. Đêm nay Thịnh chết, mà tôi lại là người có lý do lớn nhất để muốn anh ta im miệng. Nói ra chuyện phong bì xanh lúc này thì chẳng khác gì tự tròng dây vào cổ.",
      "Trong bữa tối, Thịnh nói về \"những chuyện từ mười năm trước\" mà Quân phải được biết. Rồi anh ta ghé tai tôi: \"Mười giờ mười lăm qua thư phòng. Tôi có chuyện.\" Từ 20:30 đến 21:30 tôi ngồi đánh cờ với Quân ở phòng khách, trong chiếc áo len cardigan màu kem. Tôi không nhìn nổi ván cờ, thua nó hai ván. 21:30 tôi viện cớ mệt để lên phòng.",
      "22:15 tôi rời phòng, đi cầu thang phụ xuống hành lang đông để không ai thấy. Trong thư phòng, Thịnh nói anh ta bị ung thư gan, sống không quá nửa năm, sáng mai sẽ nói hết chuyện năm 1986 với Quân và luật sư. Anh ta mở két, lấy phong bì xanh ra cho tôi xem rồi cất lại. Tôi van xin. Ông bác sĩ sáu mươi mốt tuổi quỳ xuống van xin. Thịnh chỉ nói: \"Mười năm rồi, tôi không giữ nổi nữa.\" 22:30, đồng hồ quả lắc đánh một tiếng báo mười rưỡi, anh ta bảo tôi về đi. Lúc tôi ra, anh ta còn sống, ngồi bên cốc trà gừng, mắt đỏ hoe. 22:32 tôi về tới phòng bằng cầu thang phụ.",
      "Tôi ngồi trên giường, không thắp đèn, nghĩ xem sáng mai sẽ nhìn mặt thằng Quân thế nào. Khoảng 22:33 tôi nghe cửa phòng bà Lan, ngay đối diện, khẽ mở. Sàn gỗ kêu cót két theo bước chân đi về phía cầu thang phụ rồi xuống dưới. Tôi nhận ra mùi nước hoa hồng thoảng qua khe cửa. 22:50 điện tắt phụt, đúng lúc ấy có tiếng chân vội vã chạy lên từ cầu thang phụ, cửa phòng đối diện đóng sập lại. Rồi tôi nghe tiếng nước dội trong phòng tắm chung giữa hai phòng. Tôi chỉ nghĩ bà ấy xuống tìm chồng, hai vợ chồng lại cãi nhau.",
      "22:52 tôi cầm đèn pin xuống phòng khách bằng cầu thang chính. 22:55 có tiếng vỡ ở phía thư phòng. 22:58 bà Lan cầm nến xuống, không còn khoác chiếc khăn choàng len kem bà quấn suốt bữa tối, người nồng mùi nước hoa. Rồi Tư vào, nói làm vỡ bình trước cửa thư phòng, gõ cửa không ai trả lời. Bà Lan gạt đi ngay: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" 23:00 Quân và cô Diệp xuống. Từ 23:05 bà Lan ngồi sát bên tôi cạnh lò sưởi, nói không ngớt, chưa bao giờ bà thân mật với tôi như thế. Hai lần bà hỏi tôi mấy giờ, rồi nhắc to cho cả phòng nghe: \"Mới 11 giờ 10\", rồi \"11 giờ 15 rồi đấy\".",
      "23:30 cô Diệp hét lên. Tôi quỳ xuống bên người bạn của mình. Người còn hơi ấm dưới lớp áo dày, chiếc đồng hồ quả lắc dừng ở 23:15, và tôi đã nói theo nó: chết khoảng 15 đến 20 phút trước. Tôi ngửi thấy mùi thuốc an thần trong cốc trà gừng, mùi của chính thứ thuốc tôi kê cho bà Lan, và tôi nói to điều đó lên. Bây giờ nghĩ lại tôi mới thấy lạnh gáy: thư phòng lạnh như băng, lò sưởi đã tắt, mà đêm nay không ai nghe chuông 11 giờ. Lời khám của tôi có thể đã sai, và người đã dắt tôi đến cái giờ ấy là ai.",
      "Trước mặt mọi người, câu chuyện của tôi phải là: \"21:30 tôi lên phòng đọc sách, không ra khỏi phòng cho đến khi mất điện, 22:52 thì xuống phòng khách. Tối nay tôi không hề vào thư phòng.\" Nếu tôi kể chuyện nghe thấy bà Lan, người ta sẽ hỏi vì sao giờ ấy tôi còn thức, còn ngồi dỏng tai, và rồi sẽ lần ra tôi đã ở trong thư phòng từ 22:15 đến 22:30. Cuốn sổ tay của Thịnh có thể ghi giờ hẹn tôi, và phong bì xanh vẫn nằm trong két. Tôi không giết Thịnh. Đêm nay tôi phải tìm ra ai đã làm, mà không để cái phong bì xanh bị mở ra trước mặt thằng Quân."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Thịnh (+3 điểm).",
      "Chuyện năm 1986 không bị lộ. Phong bì xanh vẫn nằm trong két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV4",
     "name": "Tô Ngọc Diệp",
     "short": "Cô Diệp",
     "age": 28,
     "gender": "nữ",
     "role": "Thư ký riêng, mới làm 8 tháng",
     "look": "Sơ mi xanh, khoác áo len cardigan",
     "room": "Phòng Diệp",
     "color": "#4f7fa8",
     "story": [
      "Ở biệt thự Hoa Sứ, ai cũng gọi tôi là cô Diệp, thư ký Tô Ngọc Diệp, hai mươi tám tuổi, gõ máy chữ nhanh và ít nói. Không ai biết tên thật của tôi là Nguyễn Ngọc Diệp. Tôi lấy họ mẹ để không ai trong đồn điền này nhớ ra cái tên Nguyễn Văn Bảy.",
      "Ba tôi là công nhân phun thuốc ở đồn điền Thịnh Phát. Năm 1989, khi tôi hai mươi mốt tuổi, ba đi làm về sau một ca phun thuốc, nôn thốc nôn tháo, rồi co giật trên chiếc chõng tre. Mấy chú cùng tổ cũng ngã bệnh. Ba mất sau hai ngày. Giấy chứng tử ghi \"sốt rét\", chữ ký bác sĩ nguệch ngoạc đến mức tôi không đọc ra tên ai. Nhà tôi nhận hai cây vàng \"tiền phúng\" kèm lời dặn đừng nói lung tung. Mẹ tôi cầm hai cây vàng đó mà khóc, vì nhà nghèo quá nên không dám trả lại.",
      "Bảy năm sau, tôi học đánh máy, đổi họ, xin vào làm thư ký cho chính người đàn ông đã mua sự im lặng của nhà tôi. Tám tháng nay ngày nào tôi cũng gõ thư cho ông ta, pha trà cho ông ta, và chờ. Tôi tin hồ sơ về những công nhân ngã bệnh năm 1989 nằm trong két sắt thư phòng. Đó là thứ duy nhất có thể trả lại cho ba tôi một cái chết có tên thật. Tôi phải giấu mình là ai. Một đứa con gái đổi họ để lẻn vào nhà kẻ thù, đêm nay lại là người đầu tiên thấy xác ông ta: người ta chỉ cần biết đến đó là đã đủ kết tội tôi, không cần nghe thêm chữ nào.",
      "Kỳ lạ là ông Thịnh đối xử với tôi tốt đến lạ. Bà Lan vì thế mà nhìn tôi như nhìn kẻ thù. Cậu Quân từng tán tỉnh, tôi né đi. Chỉ có chú Tư quản gia là hiền lành, hay phần cơm cho tôi. Còn bác sĩ Hiền thì tôi chỉ biết là bác sĩ của gia đình.",
      "Tối nay trời lạnh, tôi khoác chiếc áo len cardigan màu kem mẹ đan cho, cúc sừng hai lỗ, mặc suốt bữa tối. 21:10, ông Thịnh gọi tôi vào thư phòng đọc cho tôi đánh máy tờ \"Việc sáng 25/12\". Có một dòng tôi nhớ nguyên: \"10:00 — Nói với Quân chuyện mẹ nó năm 1986. Bác sĩ Hiền phải có mặt.\" Tôi không hiểu chuyện 1986 là gì. Khi ông mở két cất bản chính, tôi thấy bên trong có ba phong bì: xanh, vàng và nâu. Phong bì nâu ghi \"Cầu Đất 1989\". Tim tôi đập mạnh đến mức tôi sợ ông nghe thấy. Tôi kịp nhìn ông xoay mã: 1, 9, 8, còn số cuối bị tay ông che mất. 21:40 ông cho tôi về.",
      "Tôi ngồi trong phòng mình ở cánh tây, nghe cậu Quân cãi nhau với cha từ 21:45 đến 21:55, nghe chuông 10 giờ. 22:33 tôi sang cánh đông xem ông Thịnh đã đi ngủ chưa, vì tôi định nửa đêm thử mã két. Từ 22:35 đến 22:37 tôi đứng nín thở ngoài cửa thư phòng. Tôi nghe giọng ông Thịnh, lạnh tanh: \"Em tưởng mấy viên thuốc ấy làm anh ngủ được à? Sáng mai luật sư sẽ đọc hết cho cả nhà nghe.\" Rồi một giọng thì thào, nhỏ đến mức tôi không nhận ra là ai, chỉ nghe được \"...anh Thịnh... xin anh...\". Sợ bị bắt gặp, tôi rời đi. Nói ra điều này thì tôi phải thú nhận mình đứng nghe trộm, và người ta sẽ hỏi tại sao.",
      "22:38 tôi đi thẳng qua phòng ăn vào bếp, không gặp ai trên đường. Chú Tư đang ngồi cạnh bếp lò, ấm nước đang sôi, người chú phảng phất mùi rượu. Tôi xin nước nóng rồi ngồi lại nói chuyện cho tay bớt run. 22:45 cậu Quân vào từ cửa sau, ướt sũng, giày dính bùn, xin chú Tư đừng nói với ai. 22:47 tôi về phòng. 22:50 mất điện. 22:55 có tiếng đồ vỡ.",
      "23:00 tôi cầm đèn pin nhỏ xuống phòng khách. Mọi người đều ở đó. Bà Lan ngồi sát bên bác sĩ Hiền, nói luôn miệng, khác hẳn mọi ngày. Bà không còn khoác chiếc khăn choàng len kem lúc ăn tối, chỉ còn áo dài nhung, tóc rối, mùi nước hoa hồng nồng đến nhức đầu. Từ 23:10 đến 23:20 tôi đi lấy thêm nến. Chú Tư bảo nến dự trữ để trong tủ chăn khăn ở đầu cầu thang phụ tầng hai. Trên đường đi, tôi cởi chiếc áo len cardigan kem mẹ đan cho, vắt lên ghế trong phòng mình cho đỡ vướng. 23:20 tôi quay lại phòng khách với hai cây nến. 23:28 tôi nói sẽ mang nến cho ông chủ, thật ra là muốn biết ông đã ngủ say chưa. Cửa thư phòng không khóa. Ông nằm sấp cạnh két mở, đèn dầu trên bàn chưa thắp. Tôi chạm vào tay ông: đã lạnh. Tôi hét lên. Trong nửa phút trước khi mọi người chạy tới, tôi kịp liếc vào két: phong bì vàng đã mất, phong bì xanh và nâu vẫn còn. Phong bì của ba tôi nằm cách tay tôi một gang, và tôi đã không dám lấy.",
      "Tôi không giết ông ta, dù bảy năm nay tôi đã mơ đến cái chết của ông ta không biết bao nhiêu lần. Câu nói tôi nghe lúc 22:35 cứ vang trong đầu: \"mấy viên thuốc ấy\". Nhưng nói ra thì tôi phải thú nhận mình đứng nghe trộm ngoài cửa, rồi người ta sẽ hỏi vì sao, và mọi chuyện sẽ dẫn đến tên thật của tôi. Đêm nay tôi phải cầm được phong bì nâu, không để ai biết tôi là con gái của ai, và nếu được, để kẻ giết người phải trả giá thay vì một người vô tội."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ông Thịnh (+3 điểm).",
      "Lấy được phong bì màu nâu trong két sắt thư phòng (danh sách công nhân ngộ độc năm 1989 và giấy chứng tử của ba tôi), và cuối ván nó đang nằm trong tay tôi (+2 điểm).",
      "Giữ kín căn phòng của tôi: tấm ảnh ba tôi và giấy khai sinh ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
     ]
    },
    {
     "id": "NV5",
     "name": "Mai Văn Tư",
     "short": "Chú Tư",
     "age": 58,
     "gender": "nam",
     "role": "Quản gia, làm cho nhà họ Lương 32 năm",
     "look": "Áo đen quản gia",
     "room": "Phòng Tư",
     "color": "#6f7a68",
     "story": [
      "Tôi là Mai Văn Tư, năm mươi tám tuổi, quản gia nhà họ Lương. Tôi vào làm ở đây từ năm hai mươi sáu tuổi, tính đến nay đã ba mươi hai năm. Tôi thuộc từng tiếng kẹt của cánh cửa, từng bậc thang kêu cót két, từng tiếng chuông của chiếc đồng hồ quả lắc trong thư phòng. Tối nào đúng 18 giờ tôi cũng lên dây nó và chỉnh giờ theo đài, rồi ghi vào sổ công việc. Hai chục năm nay nó chưa sai một phút.",
      "Cậu Quân do tay tôi bế từ lúc còn đỏ hỏn. Bà Ngân mất rồi, ông chủ bận bịu, nên cậu lớn lên bên cạnh tôi nhiều hơn bên cha. Cậu hư thì tôi biết, nhưng với tôi cậu vẫn là thằng bé hay trốn ra vườn trà. Ông chủ nghiêm khắc, nhưng ông từng cưu mang tôi lúc khó, cái ơn ấy tôi chưa bao giờ quên. Bà Lan thì tôi không ưa, người đàn bà bước vào nhà khi mộ bà Ngân cỏ còn chưa xanh. Bác sĩ Hiền thì tôi quen mấy chục năm. Cô Diệp hiền lành, dễ mến, tôi hay để phần cơm cho cô.",
      "Vợ tôi mất sớm, con trai tôi mất vì tai nạn, để lại thằng Bin. Năm 1994 thằng Bin bị bệnh tim, bác sĩ nói phải mổ ở Sài Gòn, không mổ thì không qua nổi năm. Tôi không có tiền. Tôi cũng không dám hỏi ông chủ, vì cả đời ông chưa cho ai vay một đồng. Thế là tôi làm cái việc cả đời tôi chưa từng nghĩ mình sẽ làm. Tôi lén đem bán chiếc bình men lam Chu Đậu thế kỷ 15 trong tủ kính hành lang cho một tay buôn đồ cổ, được mười tám cây vàng, rồi đặt vào đó một chiếc bình giả làm ở Bát Tràng. Thằng Bin được mổ, giờ nó chạy nhảy khỏe mạnh. Hai năm không ai hay biết. Đêm nào tôi cũng đi ngang cái tủ kính đó và cúi mặt xuống.",
      "Nếu chuyện này lộ ra, tôi thành thằng ăn cắp già trước mặt cậu Quân. Tôi sẽ đi tù, thằng Bin không còn ai nuôi. Chưa kể, đêm nay ông chủ chết, mà tôi lại là người đập vỡ cái bình ngay trước cửa thư phòng. Người ta sẽ chẳng cần hỏi thêm gì.",
      "Tối nay trong bữa ăn, ông chủ nói trước mặt mọi người: \"Tư, trước 11 giờ đêm nay mang cái bình Chu Đậu vào thư phòng, mai luật sư xem để định giá.\" Tôi cầm muôi canh mà tay run. Một người biết xem đồ cổ chỉ cần lật đáy bình là biết. 21:00 tôi mang ấm trà vào thư phòng, ông dặn lại lần nữa: \"Trước 11 giờ mang cái bình vào đây.\" Tôi quyết định rồi: cái bình sẽ \"vô tình\" vỡ.",
      "Tôi rửa bát đến 21:50 thì bà Lan xuống bếp tự pha trà gừng, không cho tôi đụng tay vào. Tôi thấy bà lấy từ túi áo ra một gói giấy nhỏ, quay lưng về phía tôi. Từ 22:00 đến 22:30 tôi ngồi trong phòng riêng sau bếp, uống mấy chén rượu cho có gan. 22:00 nghe chuông đồng hồ. 22:20 nghe cửa sau bếp kẹt mở, có ai đó ra ngoài. 22:30 tôi ra bếp đun nước. 22:38 cô Diệp vào xin nước nóng rồi ngồi lại nói chuyện, cô có vẻ bồn chồn lắm. 22:45 cậu Quân vào cửa sau, ướt như chuột lột, giày đầy bùn, xin tôi đừng nói với ai. Tôi gật đầu, như mọi lần. 22:47 cô Diệp về phòng, cậu Quân lên lầu, tôi ngồi lại một mình.",
      "22:50 mất điện. Tôi nghĩ trời giúp mình. 22:52 tôi thắp nến, lên hành lang đông, lấy cái bình trong tủ kính. 22:55, trước cửa thư phòng, tôi buông tay cho nó rơi xuống sàn đá. Tiếng vỡ vang cả nhà. Tôi gõ cửa: \"Ông ơi, con lỡ tay làm vỡ bình.\" Không ai trả lời. Khe cửa tối om, không một tia sáng. Tôi nghĩ ông đã ngủ nên không dám mở cửa. Giờ nghĩ lại, giá lúc ấy tôi mở cửa ra...",
      "22:58 tôi về phòng khách. Bác sĩ Hiền ngồi đó với cây đèn pin, rồi bà Lan cầm nến xuống, đi từ cầu thang chính, tay bà run đến mức sáp nến nhỏ cả xuống thảm. Bà Lan bảo đừng làm phiền ông chủ. 23:00 cậu Quân và cô Diệp xuống. Chính lúc ấy tôi thấy có gì đó sai: đáng lẽ phải có chuông 11 giờ từ thư phòng vọng ra, vậy mà cả nhà ngồi đó không ai nghe thấy gì. Cái đồng hồ ấy chưa bao giờ sai. Từ 23:05 đến 23:25 tôi ra nhà kho sau bếp tìm đèn bão, một mình, lục mãi mới thấy. 23:25 tôi quay lại phòng khách, năm phút sau thì nghe cô Diệp hét.",
      "Tôi không giết ông chủ. Tôi là kẻ trộm, nhưng không phải kẻ giết người. Đêm nay tôi phải giữ kín chuyện cái bình, và bằng mọi giá không để ai đổ tội cho cậu Quân."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ông chủ (+3 điểm).",
      "Giấu chuyện tôi lén bán chiếc bình men lam Chu Đậu của ông chủ để lấy tiền mổ tim cho thằng cháu. Tờ biên nhận bán bình và giấy ra viện của cháu đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +2 điểm.",
      "Bảo vệ cậu Quân: cuối ván, cậu ấy không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    }
   ],
   "cards": {
    "scene": [
     {
      "id": "V1-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thi thể",
      "text": "Ông Thịnh nằm sấp trước két sắt mở hé, đầu hướng vào két. Vết thương sâu ở sau đầu, lệch về bên phải. Không có dấu vật lộn. Dưới gầm bàn có chiếc chặn giấy bằng đồng hình con nghê, nặng chừng 1,5 kg, đáy dính máu, có vẻ đã bị lau qua. Két sắt mở hé, bên trong còn một phong bì xanh và một phong bì nâu; ngăn trên có một vệt sạch bụi hình chữ nhật cỡ một phong bì, như vừa có thứ bị lấy đi.",
      "kind": "Then chốt",
      "gm": "Bị đánh từ phía sau, vết bên phải: người ra tay thuận tay phải. Quân thuận tay trái. Thứ bị lấy khỏi két là phong bì vàng (báo cáo thám tử về bà Lan)."
     },
     {
      "id": "V1-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đồng hồ quả lắc",
      "text": "Kim chỉ 23:15. Quả lắc đứng yên; giữa quả lắc và thành hộp có chèn một mẩu giấy gấp nhỏ. Mặt kính nguyên, đồng hồ không đổ.",
      "kind": "Then chốt",
      "gm": "Đồng hồ bị dừng có chủ ý. Giờ 23:15 là giả."
     },
     {
      "id": "V1-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đèn dầu",
      "text": "Trên bàn có đèn dầu đầy dầu, bấc trắng chưa từng cháy. Hộp diêm bên cạnh còn nguyên, chưa que nào bị quẹt. Lò sưởi đã tắt, tro nguội.",
      "kind": "Then chốt",
      "gm": "Nếu ông Thịnh còn sống và còn thức lúc mất điện 22:50, ông đã thắp đèn."
     }
    ],
    "r1": [
     {
      "id": "V1-04",
      "star": false,
      "loc": "Thư phòng",
      "title": "Cốc trà gừng",
      "text": "Cốc trà gừng mật ong còn khoảng ba phần tư. Đáy có cặn bột trắng, mùi đắng của thuốc.",
      "kind": "Nhiễu",
      "gm": "Có thuốc ngủ của Lan, nhưng ông Thịnh chỉ uống vài ngụm nên còn thức khi Lan quay lại lúc 22:34."
     },
     {
      "id": "V1-06",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản đánh máy",
      "text": "Tờ \"VIỆC SÁNG 25/12\": 9:00 Luật sư Phạm, ký di chúc mới, đưa luật sư phong bì vàng. 10:00 Nói với Quân chuyện mẹ nó năm 1986, bác sĩ Hiền phải có mặt. 11:00 Tư: chuyện cái bình. 14:00 Gọi Cầu Đất hỏi lô đất 20 ha, ai đã đến xem? Phong bì nâu: gửi luật sư mang về Sài Gòn.",
      "kind": "Động cơ",
      "gm": "Cho cả năm người một động cơ."
     },
     {
      "id": "V1-08",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Mảnh bình vỡ",
      "text": "Mảnh gốm men lam vương đầy sàn trước cửa thư phòng, có vài giọt sáp nến. Một mảnh đáy in mực xanh: \"Bát Tràng 1993\".",
      "kind": "Động cơ",
      "gm": "Bình Chu Đậu thế kỷ 15 là đồ giả. Trỏ về Tư."
     },
     {
      "id": "V1-09",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Cầu thang phụ",
      "text": "Trên tay vịn cầu thang phụ (nối hành lang đông với tầng 2), ngang tầm tay có một vệt nâu đỏ nhỏ đã khô.",
      "kind": "Then chốt",
      "gm": "Hung thủ rời hiện trường lên tầng 2. Tầng 2 có phòng Lan, Quân, Hiền."
     },
     {
      "id": "V1-10",
      "star": false,
      "loc": "Vườn",
      "title": "Dấu giày",
      "text": "Dưới cửa sổ thư phòng có dấu giày nam cỡ lớn in trên bùn đỏ, mũi giày quay vào cửa sổ, rồi đi tiếp về phía cửa sau bếp. Cửa sổ vẫn cài chốt từ bên trong, rèm hở một khe, bậu cửa khô ráo: người này chỉ đứng ngoài nhìn vào.",
      "kind": "Nhiễu",
      "gm": "Của Quân, lúc nhìn trộm qua khe rèm. Cửa cài trong nên không ai vào thư phòng từ vườn."
     },
     {
      "id": "V1-11",
      "star": false,
      "loc": "Vườn",
      "title": "Cổng sau",
      "text": "Ở cổng sau có một đầu lọc thuốc lá Jet còn mới, đúng loại Quân hút cả tối ở phòng khách, và vết bánh xe máy lạ trên đất ướt, như vừa có người đi xe máy tới rồi quay về.",
      "kind": "Nhiễu",
      "gm": "Quân ra cổng sau gặp người đòi nợ (Hai Sẹo). Nối với giấy nợ ở phòng Quân."
     },
     {
      "id": "V1-13",
      "star": false,
      "loc": "Bếp",
      "title": "Sổ công việc của chú Tư",
      "text": "\"24/12. 18:00 lên dây, chỉnh giờ đồng hồ thư phòng theo đài, đúng giờ. Đồng hồ đánh chuông mỗi giờ, một tiếng mỗi nửa giờ.\"",
      "kind": "Then chốt",
      "gm": "Đồng hồ chạy đúng. Nếu chạy đến 23:15 thì phải có chuông 23:00, mà không ai nghe."
     },
     {
      "id": "V1-14",
      "star": false,
      "loc": "Phòng khách",
      "title": "Gói giấy cạnh lò sưởi",
      "text": "Trong sọt rác cạnh lò sưởi phòng khách có một gói giấy nhỏ vo tròn, còn dính bột trắng. Giấy in tên một nhà thuốc ở Đà Lạt và dòng \"Đơn của bà Hà Thu Lan\".",
      "kind": "Nhiễu",
      "gm": "Lan bỏ thuốc ngủ vào trà gừng. Thuốc không giết ông Thịnh, nhưng cho thấy Lan muốn ông ngủ say để vào lấy phong bì vàng."
     },
     {
      "id": "V1-15",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Tủ kính",
      "kind": "Động cơ",
      "text": "Tủ kính ở hành lang đông còn một chỗ trống trên đế gỗ, tấm nhãn đồng ghi \"Bình men lam Chu Đậu, thế kỷ 15\". Chốt tủ có vết cạy cũ đã được đánh xi che lại. Lớp bụi dưới đế bình mỏng hơn hẳn các ngăn khác, như chiếc bình từng bị nhấc ra rồi đặt cái khác vào.",
      "gm": "Bình thật đã bị đánh tráo từ lâu. Cùng mảnh \"Bát Tràng 1993\" chỉ về bí mật của Tư."
     },
     {
      "id": "V1-16",
      "star": false,
      "loc": "Bếp",
      "title": "Hai chiếc chén",
      "kind": "Hỗ trợ",
      "text": "Trên bàn bếp có ấm nước gần cạn và hai chiếc chén: một chén nước gừng còn vết son môi nhạt, một chén rượu thuốc. Hai chiếc ghế kéo sát nhau cạnh bếp lò. Cây nến trên bàn cháy dở, sáp chảy thành vệt dài.",
      "gm": "Diệp và Tư ngồi cùng nhau trong bếp từ 22:38 đến 22:47, làm chứng cho nhau đúng lúc án mạng xảy ra."
     }
    ],
    "twist": [
     {
      "id": "T-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Lật thi thể",
      "text": "Khi lật thi thể để đặt lên sofa, mọi người thấy bàn tay phải ông Thịnh nắm chặt một túm tua len màu kem, sợi dài, đứt ra từ mép một món đồ đan bằng len.",
      "kind": "Then chốt",
      "gm": "Tua khăn choàng len kem của Lan. Người chơi dễ nghĩ đến áo len kem của Hiền hoặc Diệp, nhưng áo cardigan không có tua."
     },
     {
      "id": "T-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thư bệnh viện",
      "text": "Trong túi áo gi-lê của ông Thịnh: thư của Bệnh viện Chợ Rẫy, ngày 2/12/1996: \"Ung thư gan giai đoạn cuối, tiên lượng 3 đến 6 tháng.\"",
      "kind": "Động cơ",
      "gm": "Giải thích vì sao ông muốn nói hết sự thật. Hiền không phải người khám cho ông."
     },
     {
      "id": "T-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản nháp di chúc mới",
      "text": "Trong ngăn kéo bàn: \"Quân thừa kế đồn điền, với điều kiện không bán đất trong 10 năm. Lan: căn nhà ở Sài Gòn, không gì thêm. Một phần ba vàng và tiền: cho con gái của Nguyễn Văn Bảy, công nhân đồn điền mất năm 1989, để chuộc lỗi. Tư: 5 cây vàng cho thằng Bin chữa bệnh.\"",
      "kind": "Động cơ",
      "gm": "Lan mất gần hết. Bất ngờ cho Diệp và Tư."
     }
    ],
    "r2": [
     {
      "id": "V2-01",
      "star": true,
      "loc": "Thư phòng",
      "title": "Sổ tay da",
      "text": "Rơi khuất dưới gầm bàn. Trang cuối, nét bút máy: \"24/12. 22h15 — D. Phải nói cho xong, trước khi Quân nghe từ người khác.\"",
      "kind": "Then chốt",
      "gm": "D là \"Doctor\", Hiền vào thư phòng 22:15 đến 22:30. Nhưng 22:35 ông Thịnh còn nói chuyện với người khác (lời Diệp), nên cuộc hẹn này không phải lúc án mạng. Thẻ mồi nghi Hiền."
     },
     {
      "id": "V2-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Mẩu giấy chèn quả lắc",
      "text": "Mở ra là một tờ nháp đánh máy bị vò, cùng nội dung tờ \"Việc sáng 25/12\" nhưng gõ sai vài chữ. Sọt rác thư phòng còn mấy tờ giống hệt.",
      "kind": "Nhiễu",
      "gm": "Kẻ chỉnh đồng hồ dùng giấy có sẵn tại chỗ. Dễ khiến người chơi nghi Diệp."
     },
     {
      "id": "V2-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì xanh",
      "text": "Ghi \"1986\". Giấy tờ viết tay của ông Thịnh: đêm 14/3/1986 bác sĩ Hiền say rượu, tiêm cho bà Ngân liều thuốc gấp mười, rồi ký giấy chứng tử ghi nhồi máu cơ tim. Kèm vỏ ống thuốc cũ.",
      "kind": "Động cơ",
      "gm": "Bí mật của Hiền. Động cơ mạnh nhưng phong bì vẫn còn trong két: hung thủ không lấy nó."
     },
     {
      "id": "V2-04",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì nâu",
      "text": "Ghi \"Cầu Đất 1989\". Danh sách 7 công nhân ngộ độc sau đợt phun thuốc tháng 8/1989, một người chết: Nguyễn Văn Bảy. Kèm bản sao giấy chứng tử ghi \"sốt rét\", chữ ký: BS Đỗ Văn Hiền.",
      "kind": "Động cơ",
      "gm": "Nối Hiền với chuyện 1989. Mồi nghi Hiền và Diệp."
     },
     {
      "id": "V2-05",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giày và áo khoác",
      "text": "Dưới gầm giường: đôi giày da cỡ 42 ướt sũng, đế bám bùn đỏ. Áo khoác dạ nâu treo trên ghế, ướt, đủ cúc (cúc sừng 4 lỗ). Đồng hồ đeo tay trên bàn, dây mòn theo kiểu đeo tay phải.",
      "kind": "Hỗ trợ",
      "gm": "Quân ra vườn. Cúc 4 lỗ khác cúc ở T-01. Đeo đồng hồ tay phải: thuận tay trái."
     },
     {
      "id": "V2-06",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giấy ủy quyền",
      "text": "Giấy ủy quyền bán 20 ha đất ở Cầu Đất ngày 10/12/1996, ký tên Lương Bá Thịnh, nét chữ ký nghiêng khác thường. Kèm mảnh giấy: \"Hai Sẹo: 60 cây. Hạn cuối Tết.\"",
      "kind": "Động cơ",
      "gm": "Bí mật của Quân."
     },
     {
      "id": "V2-07",
      "star": false,
      "loc": "Phòng Lan",
      "title": "Vỉ thuốc và thư",
      "text": "Vỉ Diazepam 5 mg, đơn của BS Đỗ Văn Hiền, vỉ mới mở hôm qua đã mất 3 viên. Thư viết dở: \"Anh Khoa yêu, sau Tết em sẽ rời khỏi ngôi nhà này. Chỉ cần lấy lại được cái phong bì...\"",
      "kind": "Động cơ",
      "gm": "1 viên đêm qua, 2 viên tối nay. Lan muốn lấy lại phong bì vàng."
     },
     {
      "id": "V2-08",
      "star": false,
      "loc": "Phòng Lan",
      "title": "Lò sưởi nhỏ và tủ áo",
      "text": "Trong lò sưởi nhỏ của phòng: tro giấy còn hơi ấm, một mảnh chưa cháy hết: \"...anh Khoa... phòng trà... khoảng 40 cây...\", cạnh đó là một góc phong bì màu vàng. Dưới đáy tủ áo, cuộn tròn sau mấy chiếc áo dài: chiếc khăn choàng len màu kem, mép khăn bị giật đứt mất một túm tua, một góc khăn có vết nâu sẫm như vừa lau thứ gì.",
      "kind": "Then chốt",
      "gm": "Phong bì vàng bị lấy từ két đã được đốt ở đây. Tua khăn khớp T-01. Vết nâu là máu lau chặn giấy."
     },
     {
      "id": "V2-09",
      "star": false,
      "loc": "Hành lang tầng 2",
      "title": "Phòng tắm chung",
      "text": "Giữa phòng bà Lan và phòng bác sĩ Hiền có một phòng tắm nhỏ dùng chung. Chậu sứ còn nước pha màu hồng nhạt chưa đổ. Chiếc khăn mặt trắng vắt trên thành chậu loang mấy vệt nâu, thoang thoảng mùi nước hoa hồng.",
      "kind": "Hỗ trợ",
      "gm": "Lan rửa tay sau 22:50. Mùi nước hoa hồng của Lan. Hiền nghe tiếng nước dội lúc ấy."
     },
     {
      "id": "V2-10",
      "star": false,
      "loc": "Phòng Diệp",
      "title": "Ảnh và giấy tờ",
      "text": "Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\". Đèn pin và đôi găng tay vải để sẵn. Trên lưng ghế vắt một chiếc áo len cardigan màu kem cỡ nhỏ, cúc sừng, đủ cúc, không có tua, khô và sạch.",
      "kind": "Then chốt",
      "gm": "Diệp là con ông Bảy và định mở két. Áo len của Diệp không có tua, không liên quan T-01."
     },
     {
      "id": "V2-11",
      "star": false,
      "loc": "Phòng Tư",
      "title": "Biên nhận",
      "text": "Biên nhận viết tay: \"Nhận bình men lam Chu Đậu, 18 cây vàng, 6/1994.\" Kèm giấy ra viện Bệnh viện Nhi Đồng 1 của bé Mai Văn Bin, mổ tim tháng 7/1994.",
      "kind": "Động cơ",
      "gm": "Bí mật của Tư."
     },
     {
      "id": "V2-12",
      "star": true,
      "loc": "Hành lang tầng 2",
      "title": "Vị trí các phòng",
      "text": "Cửa phòng bà Lan và phòng khách của bác sĩ Hiền đối diện nhau, cách đầu cầu thang phụ ba bước. Sàn gỗ thông cũ, bước lên là kêu cót két. Ngồi trong phòng bà Lan nghe rõ ai đi lại ngoài hành lang.",
      "kind": "Hỗ trợ",
      "gm": "Củng cố lời khai của Hiền về tiếng bước chân từ phòng Lan lúc 22:33 và 22:50."
     },
     {
      "id": "V2-13",
      "star": false,
      "loc": "Phòng Hiền",
      "title": "Áo len và lá thư dở",
      "kind": "Hỗ trợ",
      "text": "Chiếc áo len cardigan màu kem cỡ lớn treo trên móc, đủ năm cúc sừng, không có tua, khô ráo, không một vết bẩn. Trên bàn có lá thư viết dở, nét chữ run: \"Quân, chú có lỗi với mẹ con. Chú không mong con tha thứ...\". Lò sưởi nhỏ nguội lạnh, không có tro mới.",
      "gm": "Hiền có tội với bà Ngân nhưng áo len nguyên vẹn, lò sưởi không đốt gì: không phải hung thủ."
     }
    ]
   },
   "ballot": {
    "culprit": {
     "label": "Ai là hung thủ?",
     "answer": "NV2"
    },
    "time": {
     "label": "Ông Thịnh chết trước hay sau lúc mất điện 22:50?",
     "options": [
      {
       "id": "before",
       "text": "Trước 22:50"
      },
      {
       "id": "after",
       "text": "Sau 22:50"
      }
     ],
     "answer": "before",
     "scoreText": "Đúng thời điểm (trước 22:50)"
    },
    "motive": {
     "label": "Động cơ của hung thủ là gì?",
     "options": [
      {
       "id": "m1986",
       "text": "Che giấu cái chết của bà Ngân năm 1986"
      },
      {
       "id": "money",
       "text": "Giành tài sản trước khi di chúc mới được lập"
      },
      {
       "id": "m1989",
       "text": "Trả thù cho cái chết của công nhân năm 1989"
      },
      {
       "id": "affair",
       "text": "Ngăn bí mật ngoại tình và tiền bạc bị lộ"
      }
     ],
     "answer": "affair"
    }
   },
   "scoring": {
    "innocent": {
     "culprit": 3,
     "time": 1,
     "motive": 1
    },
    "missions": {
     "NV1": [
      {
       "type": "cardHidden",
       "card": "V2-06",
       "pts": 2,
       "text": "Giữ kín được giấy ủy quyền bán đất giả chữ ký"
      },
      {
       "type": "notTopVoted",
       "who": "NV1",
       "pts": 1,
       "text": "Quân không bị nhiều phiếu nhất"
      }
     ],
     "NV2": [
      {
       "type": "notTopVoted",
       "who": "NV2",
       "pts": 5,
       "text": "Bà Lan không bị nhiều phiếu nhất"
      },
      {
       "type": "majority",
       "q": "time",
       "value": "after",
       "pts": 2,
       "text": "Đa số tin ông Thịnh chết sau 22:50"
      },
      {
       "type": "cardHidden",
       "card": "V2-08",
       "pts": 1,
       "text": "Giữ kín được tro phong bì vàng và chiếc khăn choàng"
      }
     ],
     "NV3": [
      {
       "type": "cardHidden",
       "card": "V2-03",
       "pts": 2,
       "text": "Giữ kín được phong bì xanh chuyện năm 1986"
      },
      {
       "type": "notTopVoted",
       "who": "NV3",
       "pts": 1,
       "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"
      }
     ],
     "NV4": [
      {
       "type": "holdsCard",
       "card": "V2-04",
       "pts": 2,
       "text": "Cuối ván đang giữ phong bì nâu"
      },
      {
       "type": "cardHidden",
       "card": "V2-10",
       "pts": 1,
       "text": "Giữ kín được ảnh ba và giấy khai sinh"
      }
     ],
     "NV5": [
      {
       "type": "cardHidden",
       "card": "V2-11",
       "pts": 2,
       "text": "Giữ kín được biên nhận bán bình"
      },
      {
       "type": "notTopVoted",
       "who": "NV1",
       "pts": 1,
       "text": "Cậu Quân không bị nhiều phiếu nhất"
      }
     ]
    }
   },
   "solution": {
    "summary": "Hung thủ là bà Hà Thu Lan. Bà đánh chết ông Thịnh lúc khoảng 22:40, không phải 23:15, rồi chỉnh đồng hồ quả lắc để tạo giờ chết giả vào lúc mình đang ngồi cạnh bác sĩ Hiền, nhằm cướp lại phong bì vàng: báo cáo thám tử về chuyện ngoại tình và 40 cây vàng.",
    "chain": [
     [
      "Giờ 23:15 là giả",
      "Quả lắc bị chèn giấy, đồng hồ không đổ (V1-02). Đồng hồ chạy đúng và đánh chuông mỗi giờ (V1-13), nhưng lúc 23:00 cả nhà ngồi ở phòng khách mà không ai nghe chuông. Vậy đồng hồ đã dừng trước 23:00."
     ],
     [
      "Ai được lợi từ giờ giả",
      "Chỉ Lan và Hiền có chứng cớ ngoại phạm chắc chắn lúc 23:15. Lan là người bám lấy Hiền, hỏi giờ rồi nói to hai lần. Hiền chỉ đọc giờ chết theo chiếc đồng hồ đã dừng."
     ],
     [
      "Giờ chết thật 22:37 đến 22:50",
      "22:30 Hiền rời đi khi ông Thịnh còn sống (lời Hiền). 22:35 đến 22:37 ông Thịnh còn nói \"mấy viên thuốc ấy\" với một người thì thào (lời Diệp). Khoảng 22:40 có bóng người mảnh khoác đồ sáng màu đứng sau lưng ông (lời Quân). Đèn dầu chưa thắp (V1-03), 22:55 khe cửa tối và không ai trả lời (lời Tư). Cốc trà còn ba phần tư (V1-04) nên ông còn thức."
     ],
     [
      "Loại trừ",
      "Diệp và Tư ở cùng nhau trong bếp 22:38 đến 22:47 (V1-16). Quân ở ngoài vườn, cửa sổ cài trong (V1-10), và thuận tay trái (V2-05). Hiền về phòng 22:32, áo len nguyên vẹn, không có tua, lò sưởi không đốt gì (V2-13). Phong bì xanh của Hiền còn trong két (V2-03): kẻ giết người lấy đi phong bì vàng, phong bì về chính mình."
     ],
     [
      "Xác nhận Lan",
      "Túm tua len kem trong tay nạn nhân (T-01) khớp chiếc khăn choàng rách giấu trong tủ áo phòng Lan, cùng tro phong bì vàng trong lò sưởi (V2-08). Chậu nước hồng và khăn mặt có mùi nước hoa hồng ở phòng tắm chung (V2-09). Vết máu cầu thang phụ (V1-09) và tiếng bước chân từ phòng Lan lúc 22:33 và 22:50 (lời Hiền, V2-12). Lan xuống lúc 22:58 đã bỏ khăn choàng (lời Quân, Hiền, Diệp)."
     ],
     [
      "Động cơ",
      "Báo cáo thám tử trong phong bì vàng: ngoại tình với anh Khoa, 40 cây vàng (V2-08, V2-07). Sáng mai luật sư sẽ nhận phong bì vàng (V1-06), di chúc mới gạch gần hết phần của Lan (T-03)."
     ]
    ],
    "epilogue": [
     {
      "who": "NV5",
      "say": "Chú Tư. Ba mươi hai năm trung thành, một lần trộm. Chú bán chiếc bình Chu Đậu để cứu đứa cháu bị bệnh tim, rồi đập vỡ chiếc bình giả lúc mười giờ năm mươi lăm. Nhưng trong bản di chúc mới, ông Thịnh để lại năm cây vàng, cho thằng Bin chữa bệnh. Ông chủ đã biết. Và đã tha thứ.",
      "audio": "epi-0",
      "mood": "calm"
     },
     {
      "who": "NV3",
      "say": "Bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Đêm ấy ông đã quỳ xuống van xin người bạn sắp chết. Ông rời thư phòng lúc mười giờ rưỡi, khi Thịnh vẫn còn sống. Và một giờ sau, ông nhìn chiếc đồng hồ đã chết, đọc lên một giờ chết sai, mà không biết mình đang làm chứng cho kẻ giết người.",
      "mood": "calm",
      "audio": "HSVIP1-epi-1"
     },
     {
      "who": "NV1",
      "say": "Quân. Nợ cờ bạc, một chữ ký giả, và một cuộc hẹn dưới mưa ở cổng sau. Trên đường về, anh đã đứng dưới cửa sổ thư phòng, và nhìn thấy kẻ giết cha mình qua khe rèm. Anh đã không gõ cửa sổ.",
      "audio": "epi-2",
      "mood": "calm"
     },
     {
      "who": "NV4",
      "say": "Cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Cô vào nhà kẻ thù để tìm một tờ giấy. Nhưng ông Thịnh biết cô là ai từ lâu. Bản di chúc mới để lại cho cô một phần ba tài sản. Để chuộc lỗi.",
      "mood": "calm",
      "audio": "HSVIP1-epi-3"
     },
     {
      "who": "NV2",
      "say": "Và bà Lan. Người tình ở Sài Gòn, bốn mươi cây vàng, và một gói thuốc ngủ trong cốc trà gừng. Nhưng ông Thịnh chỉ nhấp vài ngụm. Khi bà bước vào thư phòng để lấy lại phong bì vàng, ông vẫn còn thức, và đang chờ bà. Chiếc chặn giấy hình con nghê. Kim đồng hồ vặn tới mười một giờ mười lăm. Rồi bà ngồi xuống cạnh bác sĩ Hiền, và nói to giờ, hai lần. Kẻ giết người đã mượn chính miệng ông bác sĩ để đọc giờ chết giả.",
      "mood": "slow",
      "audio": "HSVIP1-epi-4"
     }
    ],
    "debrief": [
     "Đâu là manh mối bạn đã bỏ qua?",
     "Lời khai nào bạn giấu mà nếu nói ra sớm sẽ phá án nhanh hơn? (Thường là Hiền và Diệp: một người nghe thấy tiếng bước chân, một người nghe thấy câu nói về mấy viên thuốc.)"
    ]
   }
  },
  "HSVIP2": {
   "title": "Đêm cuối ở biệt thự Hoa Sứ · Hồ sơ mở lại",
   "narration": {
    "intro": [
     {
      "sfx": "clockStrike",
      "say": "Có người trong các người đã từng ngồi bên lò sưởi này. Đã từng nghe chiếc đồng hồ dừng ở mười một giờ mười lăm.",
      "audio": "vip-intro-a",
      "mood": "whisper"
     },
     {
      "say": "Các người tưởng mình đã biết chuyện gì xảy ra đêm ấy. Hồ sơ này được mở lại. Đừng tin vào trí nhớ của mình.",
      "audio": "vip-intro-b",
      "mood": "slow"
     },
     {
      "pause": 1.0
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "pause": 1.2
     },
     {
      "say": "Đà Lạt. Đêm Giáng sinh, hai mươi bốn tháng mười hai, năm một nghìn chín trăm chín mươi sáu.",
      "audio": "intro-1",
      "mood": "slow"
     },
     {
      "say": "Bảy giờ tối, năm người ngồi vào bàn ăn cùng ông Lương Bá Thịnh, chủ đồn điền trà Thịnh Phát, trong biệt thự Hoa Sứ.",
      "audio": "intro-2"
     },
     {
      "sfx": "glass",
      "say": "Giữa bữa, ông gõ ly, và nói ba điều.",
      "audio": "intro-3"
     },
     {
      "voice": "old",
      "say": "Chín giờ sáng mai, luật sư Phạm từ Sài Gòn lên. Tôi sẽ lập di chúc mới.",
      "audio": "intro-4",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Trong nhà này, có người đã phản bội tôi. Có những chuyện từ mười năm trước. Quân, con cũng phải được biết. Sáng mai, mọi chuyện sẽ được nói ra.",
      "audio": "intro-5",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Tư. Trước mười một giờ đêm nay, mang cái bình Chu Đậu ở tủ kính hành lang vào thư phòng.",
      "audio": "intro-6",
      "mood": "old"
     },
     {
      "say": "Bữa ăn kết thúc trong im lặng. Ông Thịnh vào thư phòng, như mọi tối.",
      "audio": "intro-7",
      "mood": "slow"
     },
     {
      "sfx": "rainUp",
      "say": "Mười giờ mười lăm, mưa trái mùa đổ xuống. Gió rít qua rặng thông.",
      "audio": "intro-8"
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Mười giờ năm mươi, một cây thông đổ đè đường dây.",
      "audio": "intro-9",
      "mood": "tense"
     },
     {
      "sfx": "powerDown",
      "vfx": "blackout",
      "say": "Cả biệt thự chìm vào bóng tối. Điện thoại bàn câm lặng.",
      "audio": "intro-10",
      "mood": "slow"
     },
     {
      "sfx": "shatter",
      "say": "Mười giờ năm mươi lăm, dưới nhà vang lên một tiếng đồ vỡ.",
      "audio": "intro-11",
      "mood": "tense"
     },
     {
      "pause": 1.5
     },
     {
      "sfx": "scream",
      "vfx": "flash",
      "say": "Mười một giờ ba mươi. Cô Diệp hét lên.",
      "audio": "intro-13",
      "mood": "shock"
     },
     {
      "say": "Ông Thịnh nằm sấp trên sàn thư phòng, trước chiếc két sắt mở hé.",
      "audio": "intro-14",
      "mood": "slow"
     },
     {
      "sfx": "chime1",
      "say": "Chiếc đồng hồ quả lắc trong thư phòng dừng ở mười một giờ mười lăm. Bác sĩ Hiền khám dưới ánh nến, và nói: ông chết khoảng mười lăm đến hai mươi phút trước. Người còn ấm.",
      "audio": "intro-15",
      "mood": "slow"
     },
     {
      "say": "Cây đổ chắn đèo. Công an chỉ lên được khi trời sáng. Trước bình minh, các người phải tìm ra ai đã ra tay.",
      "audio": "intro-16",
      "mood": "slow"
     },
     {
      "pause": 0.8
     },
     {
      "say": "Và kẻ đó... đang ngồi cùng các người.",
      "audio": "intro-18",
      "mood": "whisper"
     }
    ],
    "read": [
     {
      "sfx": "clockStrike",
      "say": "Mỗi người hãy tìm một góc khuất, mở kịch bản của mình ra. Đọc một mình. Không ai được nói chuyện.",
      "audio": "read-0",
      "mood": "slow"
     },
     {
      "say": "Hãy nhớ: bạn được phép nói dối. Nhưng không bao giờ được bịa nội dung một manh mối đã công khai.",
      "audio": "read-1",
      "mood": "whisper"
     }
    ],
    "intros": [
     {
      "sfx": "fireCrackle",
      "say": "Mọi người tụ lại bên lò sưởi. Ngọn nến chập chờn. Lần lượt từng người, hãy nói mình là ai, và từ tám giờ rưỡi tới mười một giờ rưỡi, mình đã ở đâu.",
      "audio": "intros-0"
     }
    ],
    "search1": [
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Theo lời bác sĩ Hiền, ông Thịnh chết lúc mười một giờ mười lăm.",
      "audio": "search1-0",
      "mood": "slow"
     },
     {
      "say": "Công an sẽ tới khi trời sáng. Trước đó, các người có thể khám xét căn nhà. Ba điều đầu tiên, ai bước vào thư phòng cũng thấy.",
      "audio": "search1-1"
     },
     {
      "sfx": "paper",
      "say": "Thi thể. Chiếc đồng hồ quả lắc. Và ngọn đèn dầu trên bàn. Thẻ hiện trường đã được mở cho cả bàn.",
      "audio": "search1-2"
     },
     {
      "say": "Mỗi người được lục soát hai lần, ở thư phòng, hành lang đông, ngoài vườn, phòng khách hoặc nhà bếp.",
      "audio": "search1-3"
     }
    ],
    "talk1": [
     {
      "sfx": "clockStrike",
      "say": "Hết giờ khám xét. Hãy ngồi lại với nhau. Ai đang nói thật, ai đang che giấu điều gì?",
      "audio": "talk1-0",
      "mood": "tense"
     }
    ],
    "search2": [
     {
      "sfx": "wind",
      "say": "Gần một giờ sáng. Mọi người quyết định lật thi thể, để đặt ông lên sofa cho tử tế.",
      "audio": "search2-0",
      "mood": "slow"
     },
     {
      "sfx": "sting",
      "vfx": "flash",
      "say": "Và khi đó, dưới ngực ông Thịnh, có một thứ rơi ra.",
      "audio": "search2-1",
      "mood": "whisper"
     },
     {
      "sfx": "paper",
      "say": "Ba thẻ mới đã được mở cho cả bàn: thứ dưới ngực nạn nhân, lá thư trong túi áo, và bản nháp di chúc trong ngăn kéo.",
      "audio": "search2-2"
     },
     {
      "sfx": "doorCreak",
      "say": "Các phòng riêng trên tầng hai giờ đã mở. Mỗi người hai lượt. Không ai được lục phòng của chính mình.",
      "audio": "search2-3"
     }
    ],
    "talk2": [
     {
      "sfx": "clockStrike",
      "say": "Trời sắp sáng. Đây là lần thảo luận cuối cùng. Khi còn năm phút, mỗi người sẽ có một phút để nói ra kết luận của mình.",
      "audio": "talk2-0"
     }
    ],
    "vote": [
     {
      "sfx": "heartbeat",
      "say": "Đến lúc bỏ phiếu. Mỗi người một lá phiếu kín. Ai đã giết ông Lương Bá Thịnh?",
      "audio": "vote-0",
      "mood": "slow"
     }
    ],
    "reveal": [
     {
      "sfx": "dawn",
      "say": "Trời đã sáng. Tiếng xe công an vọng lên từ con đèo.",
      "audio": "reveal-0",
      "mood": "calm"
     }
    ]
   },
   "imgOwn": [
    "V1-03",
    "V1-04",
    "V1-08",
    "V1-15",
    "T-01",
    "V2-08",
    "V2-11"
   ],
   "characters": [
    {
     "id": "NV1",
     "name": "Lương Minh Quân",
     "short": "Quân",
     "age": 35,
     "gender": "nam",
     "role": "Con trai duy nhất của ông Thịnh",
     "look": "Áo khoác dạ nâu",
     "room": "Phòng Quân",
     "color": "#b9894f",
     "story": [
      "Tôi là Lương Minh Quân, ba mươi lăm tuổi, đứa con trai duy nhất của Lương Bá Thịnh. Người ta nhìn vào thì thấy một cậu ấm sắp thừa kế cả một đồn điền trà. Không ai thấy một thằng con lớn lên dưới cái bóng của người cha không bao giờ hài lòng, kể cả với bàn tay trái tôi dùng để cầm đũa. Ông từng trói tay trái tôi vào lưng ghế suốt một mùa hè để bắt tôi viết tay phải. Tôi vẫn thuận tay trái. Có lẽ đó là lần duy nhất tôi thắng ông.",
      "Mẹ tôi, bà Ngân, mất tháng 3 năm 1986, năm tôi hai mươi lăm tuổi. Giấy chứng tử ghi nhồi máu cơ tim, do chú Hiền ký. Chú Hiền là bạn thân của cha, cũng là người lớn duy nhất trong nhà này từng ngồi nghe tôi nói. Mẹ mất chưa đầy hai năm, cha cưới bà Lan, một ca sĩ phòng trà chỉ hơn tôi bảy tuổi. Tôi chưa bao giờ gọi bà ta là mẹ, và tôi tin bà ta cưới cha vì tiền. Chú Tư, người quản gia, là người đã nuôi tôi từ lúc còn đỏ hỏn. Còn cô thư ký Diệp mới vào làm tám tháng thì kín như bưng. Tôi từng buông vài câu đùa với cô, cô nhìn tôi như nhìn người lạ.",
      "Tôi biết người ta nói gì về mình: học kinh tế bỏ dở, làm ăn ở Sài Gòn thua lỗ, rồi sa vào bài bạc. Họ nói đúng. Có điều họ không biết tôi đã lún sâu tới đâu. Tôi nợ Hai Sẹo, chủ sòng ở Sài Gòn, sáu mươi cây vàng. Người của Hai Sẹo không đòi nợ bằng giấy tờ. Tháng trước, đường cùng, tôi làm cái việc mà đến giờ nghĩ lại vẫn còn run tay: tôi giả chữ ký của cha trên giấy ủy quyền bán hai mươi héc-ta đất trà ở Cầu Đất. Người mua đã đặt cọc ba mươi cây, tôi đem trả bớt nợ. Ngày 26 họ lên xem đất. Nếu cha biết trước ngày đó, ông sẽ không la mắng đâu. Ông sẽ gọi công an, và tôi sẽ đi tù vì tội giả mạo giấy tờ. Vì vậy chuyện này tôi phải giấu bằng mọi giá. Nói ra bây giờ, khi cha vừa chết, thì tôi chẳng khác gì tự đeo bảng \"tôi có động cơ giết người\" lên cổ.",
      "Bữa tối nay cha gõ ly và tuyên bố mai lập di chúc mới. Ông nói trong nhà có kẻ phản bội, có những chuyện từ mười năm trước mà \"Quân, con cũng phải được biết\". Tôi ngồi chết lặng. Tôi chắc chắn ông đã biết chuyện đất, còn \"chuyện mười năm trước\" thì tôi không hiểu ông ám chỉ điều gì.",
      "Ăn xong, khoảng 20:30, tôi ngồi đánh cờ tướng với chú Hiền ở phòng khách. Chú mặc chiếc áo len màu kem quen thuộc nhưng đi cờ lơ đễnh, tay cầm quân hơi run, thua tôi liền hai ván. Đến 21:30 chú bảo mệt rồi lên phòng. Tôi ngồi lại uống rượu một mình. 21:45 tôi lấy hết can đảm vào thư phòng xin cha ba mươi cây vàng để khất nợ. Cha đập bàn, hét to tới mức chắc cả nhà đều nghe: \"Mày sẽ không có một xu!\" Lúc ông quay lưng đi, tôi làm một việc hèn hạ: tôi nhét cây bút máy Parker vàng trên bàn của ông vào túi. Tôi cần một thứ làm tin với người của Hai Sẹo. 21:55 tôi đóng sầm cửa đi ra.",
      "Tôi quay về phòng khách uống tiếp. Lúc chuông đồng hồ thư phòng điểm 10 giờ, tôi thấy bà Lan bưng một cốc nước nóng đi về phía thư phòng. Khoảng 22:10 bà quay ra, đi thẳng lên lầu, mặt căng như dây đàn. Hai mươi phút sau, khi mưa đã trút xuống, tôi lẻn ra bằng cửa sau bếp, cánh cửa kẹt kêu một tiếng làm tôi giật mình, rồi đội mưa ra cổng sau. Từ 22:25 đến 22:35 tôi đứng dưới mưa với tay chân của Hai Sẹo. Tôi đưa hắn cây bút, van xin khất nợ đến Tết. Hắn cười khẩy, nổ xe máy bỏ đi.",
      "Trên đường về, khoảng 22:38 đến 22:41, tôi dừng lại dưới cửa sổ thư phòng. Tôi sợ cha phát hiện mất bút, muốn biết ông còn thức không. Qua khe rèm, đèn trong phòng vẫn sáng. Cha đang cúi xuống trước két sắt, và ngay sau lưng ông có một người đứng sát, mặc áo màu sáng. Kính mờ hơi nước, mưa táp vào mặt, tôi không thấy rõ ai. Tôi chỉ nghĩ cha đang bàn chuyện với ai đó rồi vội bỏ đi. Đến giờ tôi vẫn tự hỏi, giá lúc ấy tôi gõ cửa sổ thì sao. Nhưng nếu kể ra điều này, tôi sẽ phải giải thích vì sao lại có mặt ngoài vườn giữa đêm mưa, và câu chuyện sẽ kéo đến cây bút, đến Hai Sẹo, đến tờ giấy ủy quyền.",
      "22:45 tôi vào bếp bằng cửa sau, ướt sũng, giày bê bết bùn. Chú Tư và cô Diệp đang ngồi trong bếp. Tôi xin chú Tư đừng nói với ai, chú gật đầu như mọi lần chú bao che cho tôi từ hồi bé. 22:47 tôi lên phòng bằng cầu thang chính, thay quần áo, nhét đôi giày dưới gầm giường. 22:50 điện tắt phụt. 22:55 dưới nhà có tiếng đồ vỡ rất lớn.",
      "Tôi xuống phòng khách lúc 23:00. Chú Hiền đã ngồi đó, vẫn chiếc áo len kem, mặt trắng bệch như vừa ốm dậy. Bà Lan, chú Tư và cô Diệp cũng có mặt. Chú Tư nói lỡ tay làm vỡ bình trước cửa thư phòng. Bà Lan vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Khoảng 23:05 bà nhờ tôi ra nhà xe nổ máy phát điện. Tôi ở đó một mình đến 23:25, máy hết dầu, không nổ. Tôi quay lại phòng khách được vài phút thì nghe cô Diệp hét lên ở thư phòng.",
      "Tôi không giết cha. Tôi hận ông, nhưng tôi không giết ông. Đêm nay tôi phải tìm ra ai đã làm, đồng thời giữ cho cái giá treo cổ mang tên tờ giấy ủy quyền không rơi xuống đầu mình."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ba tôi (+3 điểm).",
      "Giấu chuyện tôi giả chữ ký ba để bán 20 ha đất ở Cầu Đất. Tờ giấy ủy quyền đó cùng mảnh giấy nợ \"Hai Sẹo: 60 cây\" đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV2",
     "name": "Hà Thu Lan",
     "short": "Bà Lan",
     "age": 42,
     "gender": "nữ",
     "role": "Vợ kế, cưới năm 1988",
     "look": "Áo dài nhung đỏ đô",
     "room": "Phòng Lan",
     "color": "#a8323e",
     "story": [
      "Tôi là Hà Thu Lan, bốn mươi hai tuổi. Người ta gọi tôi là bà Thịnh, vợ kế của ông chủ đồn điền Thịnh Phát. Mười năm trước tôi còn đứng hát ở một phòng trà ở Sài Gòn, dưới ánh đèn vàng và những tràng vỗ tay. Năm 1988 tôi cưới anh Thịnh. Ai cũng bảo tôi đổi giọng hát lấy vàng. Có lẽ họ đúng một nửa. Nửa còn lại là tôi đã từng nghĩ mình được yêu. Chúng tôi không có con. Mấy năm nay, căn biệt thự này lạnh hơn cả sương Đà Lạt. Anh Thịnh nghiêm khắc, đa nghi, nhìn tôi như nhìn một món đồ trang trí đã cũ.",
      "Trong nhà này không ai đứng về phía tôi. Quân, con chồng tôi, không thèm giấu vẻ khinh bỉ. Chú Tư quản gia trung thành với Quân hơn với tôi. Còn cô thư ký Diệp trẻ trung, kín đáo, được anh Thịnh đối xử dịu dàng đến lạ. Tôi không ngây thơ đến mức không hiểu điều đó có thể có nghĩa là gì. Người duy nhất còn lịch sự với tôi là bác sĩ Hiền. Ông khám cho tôi, kê cho tôi thuốc an thần Diazepam 5 mg, mỗi tối một viên, vì đã nhiều năm tôi không ngủ được nếu không có nó.",
      "Tôi cũng có một điều để không ngủ được. Ba năm nay tôi có anh Khoa, một nhạc công ở Sài Gòn, người duy nhất còn nhìn tôi như một người đàn bà. Tôi đã rút dần khoảng bốn mươi cây vàng từ tiền của chồng để Khoa mở một phòng trà, cái phòng trà chúng tôi hứa sẽ cùng nhau đứng hát. Tháng trước tôi biết anh Thịnh thuê thám tử. Bản báo cáo nằm trong một phong bì vàng trong két sắt thư phòng. Tôi biết mã két là 1986, năm bà Ngân mất, vì từng đứng sau cửa nhìn anh mở. Nghĩ mà xem: ông ta dùng năm người vợ cũ chết làm mã két, còn tôi sống bên cạnh mười năm chẳng được nhớ đến. Nếu phong bì ấy đến tay luật sư, tôi sẽ ra đi tay trắng với cái danh đàn bà ngoại tình, lừa tiền chồng. Khoa cũng sẽ bị lôi vào. Còn nếu bây giờ người ta biết chuyện này, người vợ có tình nhân, sắp bị gạch tên khỏi di chúc, sẽ là người đầu tiên họ nhìn vào.",
      "Trong bữa tối, khi anh Thịnh nói \"trong nhà này có người đã phản bội tôi\", tôi biết đó là nói mình. Mai luật sư đến lúc 9 giờ. Tôi chỉ còn đêm nay.",
      "20:30 tôi về phòng trên tầng hai, viết dở một bức thư cho Khoa. 21:50 tôi xuống bếp tự pha một cốc trà gừng mật ong. Chú Tư đòi pha giúp, tôi gạt đi. Tôi quay lưng lại, đổ gói bột hai viên thuốc ngủ đã nghiền sẵn vào cốc, vo gói giấy ném vào sọt rác. Tôi không chắc lão Tư có thấy không. Kế hoạch rất đơn giản: anh Thịnh ngủ say, nửa đêm tôi vào mở két lấy phong bì vàng. Thuốc ngủ không giết ai. Tôi chỉ cần một đêm anh ta không mở mắt.",
      "22:00, lúc đi qua hành lang, tôi nghe chuông đồng hồ điểm 10 giờ và thấy Quân ngồi uống rượu ở phòng khách. Trong thư phòng, anh Thịnh nhấp vài ngụm rồi đặt cốc xuống, nhìn tôi: \"Ngày mai em sẽ biết anh biết những gì.\" 22:10 tôi ra về, cốc trà còn gần đầy. Tôi lo anh uống không đủ để ngủ say.",
      "Tôi lên phòng ngồi chờ trong bóng tối, tai dỏng từng tiếng động. Khoảng 22:25 tôi nghe cửa phòng bác sĩ Hiền, ngay đối diện phòng tôi, mở ra. Sàn gỗ kêu cót két theo bước chân đi về phía cầu thang phụ rồi xuống dưới. 22:50 điện vụt tắt. Đúng lúc ấy tôi nghe tiếng chân vội vã đi lên từ cầu thang phụ, rồi cánh cửa phòng đối diện đóng lại. Tôi ngồi yên trong bóng tối, lần mò tìm diêm. Khoảng 22:54 cửa phòng đối diện lại mở, bước chân ông Hiền đi về phía cầu thang chính, có ánh đèn pin lia qua khe cửa phòng tôi. Một phút sau dưới nhà có tiếng đồ vỡ rất lớn.",
      "22:58 tôi cầm nến xuống phòng khách. Bác sĩ Hiền đã ngồi đó với cây đèn pin, vẫn chiếc áo len kem lúc ăn tối, mặt trắng bệch. Ông bảo: \"Tôi vừa ở trên phòng xuống, mất điện quá.\" Rồi chú Tư bước vào, nói lỡ tay làm vỡ cái bình trước cửa thư phòng, gõ cửa mà không thấy ông chủ trả lời. Tim tôi thót lại. Tôi vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền anh ấy.\" Tôi sợ ai bước vào cũng sẽ thấy cốc trà. 23:00 Quân và cô Diệp xuống. 23:05 tôi nhờ Quân ra nhà xe nổ máy phát, để bớt người mà lẻn vào thư phòng.",
      "Nhưng tôi không đi đâu được. Từ 23:05 đến 23:30 bác sĩ Hiền ngồi lặng bên lò sưởi cạnh tôi, cứ nhìn đồng hồ đeo tay rồi thở dài như người chờ một bản án. Ông ngồi đó thì tôi không dám đứng dậy. Rồi 23:30 cô Diệp hét lên.",
      "Tôi đã bỏ thuốc vào cốc trà của chồng. Nhưng tôi thề có trời, tôi không giết anh ấy. Giờ đây tôi phải chứng minh điều đó mà không để cái phong bì vàng bị mở ra trước mặt mọi người."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết chồng tôi (+3 điểm).",
      "Giấu chuyện tôi qua lại với anh Khoa ở Sài Gòn. Anh Thịnh đã thuê thám tử theo dõi, bản báo cáo kèm ảnh chụp lén nằm trong phong bì màu vàng ở két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV3",
     "name": "Đỗ Văn Hiền",
     "short": "Bác sĩ Hiền",
     "age": 61,
     "gender": "nam",
     "role": "Bạn thân, bác sĩ riêng của gia đình 25 năm",
     "look": "Sơ mi kẻ, khoác áo len cardigan",
     "room": "Phòng Hiền",
     "color": "#cfc3a3",
     "story": [
      "Tôi là Đỗ Văn Hiền, sáu mươi mốt tuổi, bác sĩ. Cả vùng Đà Lạt này gọi tôi là \"ông bác sĩ hiền\", vừa theo tên, vừa theo tính. Hai mươi lăm năm tôi là bác sĩ riêng của nhà họ Lương. Tôi và Thịnh là bạn học từ thời còn đi chân đất. Vợ tôi mất đã lâu, tôi không có con, nên thằng Quân với tôi chẳng khác gì con ruột. Chính vì thế mà cái tội của tôi với nó mới nặng đến vậy.",
      "Tháng 3 năm 1986, bà Ngân, mẹ thằng Quân, lên cơn hen nặng giữa đêm. Tối hôm đó tôi đã uống rượu. Tôi vẫn đến, vẫn tiêm, và tôi tiêm nhầm liều gấp mười. Chị ấy đi trước khi trời sáng. Tôi ký giấy chứng tử ghi nhồi máu cơ tim bằng chính bàn tay đã cầm ống tiêm. Thịnh biết hết. Anh ta không tố cáo tôi. Anh ta làm điều còn tệ hơn: giữ lấy nó. Mười năm nay, hễ Thịnh cần một chữ ký bác sĩ là tôi phải ký. Năm 1989, một công nhân phun thuốc tên Nguyễn Văn Bảy chết vì ngộ độc thuốc trừ sâu ở đồn điền, và tôi đã ký tờ giấy ghi \"sốt rét\". Toàn bộ chuyện năm 1986 Thịnh cất trong một phong bì màu xanh, khóa trong két sắt thư phòng. Tôi sống mười năm như một con chó bị xích, và cái xích ấy nằm trong két.",
      "Việc tôi giấu không phải chỉ vì sợ đi tù. Nếu sự thật lộ ra, ba mươi năm làm nghề của tôi, từng ca đỡ đẻ, từng đêm thức trắng bên giường bệnh, sẽ chỉ còn lại một dòng: kẻ say rượu giết người rồi làm giấy tờ giả. Và thằng Quân, đứa duy nhất còn gọi tôi bằng hai tiếng \"chú Hiền\" bằng cả tấm lòng, sẽ biết người nó tin nhất đã giết mẹ nó. Điều đó tôi không chịu nổi.",
      "Trong bữa tối nay, Thịnh nói về \"những chuyện từ mười năm trước\" mà Quân phải được biết. Rồi anh ta ghé tai tôi: \"Mười giờ rưỡi qua thư phòng. Tôi có chuyện.\" Từ 20:30 đến 21:30 tôi ngồi đánh cờ với Quân ở phòng khách, trong chiếc áo len cardigan màu kem. Tôi không nhìn nổi ván cờ, tay cầm quân run lẩy bẩy, thua nó hai ván. 21:30 tôi viện cớ mệt để lên phòng và đi đi lại lại đến mòn cả sàn.",
      "22:25 tôi rời phòng, đi cầu thang phụ xuống hành lang đông để không ai thấy. 22:30 tôi bước vào thư phòng, đúng lúc đồng hồ quả lắc đánh một tiếng báo mười rưỡi. Thịnh nói anh ta bị ung thư gan, sống không quá nửa năm, sáng mai sẽ nói hết chuyện năm 1986 và năm 1989 với Quân và luật sư. Khoảng 22:40 anh ta mở két, lấy phong bì xanh ra đặt trước mặt tôi, rồi cúi xuống cất lại và khóa két. Tôi van xin. Ông bác sĩ sáu mươi mốt tuổi quỳ xuống van xin. Thịnh chỉ nói: \"Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\"",
      "Anh ta vừa nói vừa uống cạn cốc trà gừng bà Lan mang vào, rồi ngáp dài, ngả người vào ghế bành, mí mắt sụp xuống. Tôi là bác sĩ, tôi biết vị đắng ấy: thuốc an thần tôi kê cho bà Lan. Tôi không nói gì. 22:48 Thịnh phẩy tay bảo tôi về. Lúc tôi ra, anh ta còn sống, ngồi gà gật trong ghế, két đã khóa, đèn điện còn sáng. Tôi lên cầu thang phụ, vừa về tới phòng thì 22:50 điện tắt.",
      "Tôi ngồi trong bóng tối mấy phút, nghe bên phòng bà Lan có tiếng đi lại, tiếng lục lọi. 22:54 tôi cầm đèn pin đi xuống bằng cầu thang chính. Tới chiếu nghỉ thì 22:55 có tiếng vỡ rất lớn ở phía thư phòng, rồi tiếng gõ cửa và giọng Tư gọi to \"Ông ơi, con lỡ tay làm vỡ bình\", to đến mức tôi nghĩ cả nhà đều nghe. Tôi ngồi xuống phòng khách. 22:58 bà Lan cầm nến xuống, rồi Tư vào, nói gõ cửa không ai trả lời. Bà Lan gạt đi: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Tôi gật đầu theo. Tôi vừa thấy Thịnh gà gật trong ghế, tôi tin anh ta ngủ thật. 23:00 Quân và cô Diệp xuống. Từ 23:05 tôi ngồi bên lò sưởi cạnh bà Lan, không nói nổi câu nào, cứ nhìn đồng hồ đeo tay mà đếm từng giờ đến sáng.",
      "23:30 cô Diệp hét lên. Tôi quỳ xuống bên người bạn của mình. Người còn ấm, đồng hồ quả lắc dừng ở 23:15, và tôi nói theo nó: chết khoảng 15 đến 20 phút trước. Tôi ngửi thấy mùi thuốc an thần trong đáy cốc trà gừng và nói to điều đó lên. Rồi tôi thấy két sắt mở hé. Chưa đầy mười phút trước khi mất điện, chính mắt tôi nhìn Thịnh khóa nó lại. Có ai đó đã vào đây sau tôi, khi anh ta còn sống.",
      "Trước mặt mọi người, câu chuyện của tôi phải là: \"21:30 tôi lên phòng đọc sách, không ra khỏi phòng cho đến khi mất điện, 22:54 thì xuống phòng khách. Tối nay tôi không hề vào thư phòng.\" Vì tôi biết: tôi là người cuối cùng ở cùng Thịnh trước khi mất điện, tôi có lý do lớn nhất trên đời để muốn anh ta im miệng, và nếu có ai nhìn thấy tôi qua cửa sổ, tôi sẽ là người đầu tiên bị treo cổ. Phong bì xanh vẫn nằm trong két. Tôi không giết Thịnh. Đêm nay tôi phải tìm ra ai đã làm, mà không để cái phong bì xanh bị mở ra trước mặt thằng Quân."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Thịnh (+3 điểm).",
      "Chuyện năm 1986 không bị lộ. Phong bì xanh vẫn nằm trong két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV4",
     "name": "Tô Ngọc Diệp",
     "short": "Cô Diệp",
     "age": 28,
     "gender": "nữ",
     "role": "Thư ký riêng, mới làm 8 tháng",
     "look": "Sơ mi xanh, khoác áo len cardigan",
     "room": "Phòng Diệp",
     "color": "#4f7fa8",
     "story": [
      "Ở biệt thự Hoa Sứ, ai cũng gọi tôi là cô Diệp, thư ký Tô Ngọc Diệp, hai mươi tám tuổi, gõ máy chữ nhanh và ít nói. Không ai biết tên thật của tôi là Nguyễn Ngọc Diệp. Tôi lấy họ mẹ để không ai trong đồn điền này nhớ ra cái tên Nguyễn Văn Bảy.",
      "Ba tôi là công nhân phun thuốc ở đồn điền Thịnh Phát. Năm 1989, khi tôi hai mươi mốt tuổi, ba đi làm về sau một ca phun thuốc, nôn thốc nôn tháo, rồi co giật trên chiếc chõng tre. Mấy chú cùng tổ cũng ngã bệnh. Ba mất sau hai ngày. Giấy chứng tử ghi \"sốt rét\", chữ ký bác sĩ nguệch ngoạc đến mức tôi không đọc ra tên ai. Nhà tôi nhận hai cây vàng \"tiền phúng\" kèm lời dặn đừng nói lung tung. Mẹ tôi cầm hai cây vàng đó mà khóc, vì nhà nghèo quá nên không dám trả lại.",
      "Bảy năm sau, tôi học đánh máy, đổi họ, xin vào làm thư ký cho chính người đàn ông đã mua sự im lặng của nhà tôi. Tám tháng nay ngày nào tôi cũng gõ thư cho ông ta, pha trà cho ông ta, và chờ. Tôi tin hồ sơ về những công nhân ngã bệnh năm 1989 nằm trong két sắt thư phòng. Đó là thứ duy nhất có thể trả lại cho ba tôi một cái chết có tên thật. Tôi phải giấu mình là ai. Một đứa con gái đổi họ để lẻn vào nhà kẻ thù, đêm nay lại là người đầu tiên thấy xác ông ta: người ta chỉ cần biết đến đó là đã đủ kết tội tôi, không cần nghe thêm chữ nào.",
      "Kỳ lạ là ông Thịnh đối xử với tôi tốt đến lạ. Bà Lan vì thế mà nhìn tôi như nhìn kẻ thù. Cậu Quân từng tán tỉnh, tôi né đi. Chỉ có chú Tư quản gia là hiền lành, hay phần cơm cho tôi. Còn bác sĩ Hiền thì tôi chỉ biết là bác sĩ của gia đình.",
      "Tối nay trời lạnh, tôi khoác chiếc áo len cardigan màu kem mẹ đan cho, cúc sừng hai lỗ, mặc suốt bữa tối. 21:10, ông Thịnh gọi tôi vào thư phòng đọc cho tôi đánh máy tờ \"Việc sáng 25/12\". Có một dòng tôi nhớ nguyên: \"10:00 — Nói với Quân chuyện mẹ nó năm 1986. Bác sĩ Hiền phải có mặt.\" Tôi không hiểu chuyện 1986 là gì. Khi ông mở két cất bản chính, tôi thấy bên trong có ba phong bì: xanh, vàng và nâu. Phong bì nâu ghi \"Cầu Đất 1989\". Tim tôi đập mạnh đến mức tôi sợ ông nghe thấy. Tôi kịp nhìn ông xoay mã: 1, 9, 8, còn số cuối bị tay ông che mất. 21:40 ông cho tôi về.",
      "Tôi ngồi trong phòng mình ở cánh tây, nghe cậu Quân cãi nhau với cha từ 21:45 đến 21:55, nghe chuông 10 giờ. 22:33 tôi sang cánh đông xem ông Thịnh đã đi ngủ chưa, vì tôi định nửa đêm thử mã két. Từ 22:35 đến 22:37 tôi đứng nín thở ngoài cửa thư phòng. Tôi nghe giọng ông Thịnh, mệt mỏi: \"...Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\" Rồi một giọng đàn ông khác, trầm và nhỏ, tôi chỉ nghe được \"...anh Thịnh... xin anh...\". Sợ bị bắt gặp, tôi rời đi. Nói ra điều này thì tôi phải thú nhận mình đứng nghe trộm, và người ta sẽ hỏi tại sao.",
      "22:38 tôi đi thẳng qua phòng ăn vào bếp, không gặp ai trên đường. Chú Tư đang ngồi cạnh bếp lò, ấm nước đang sôi, người chú phảng phất mùi rượu. Tôi xin nước nóng rồi ngồi lại nói chuyện cho tay bớt run. 22:45 cậu Quân vào từ cửa sau, ướt sũng, giày dính bùn, xin chú Tư đừng nói với ai. 22:47 tôi về phòng. 22:50 mất điện. 22:55 có tiếng đồ vỡ.",
      "23:00 tôi cầm đèn pin nhỏ xuống phòng khách. Mọi người đều ở đó, bác sĩ Hiền mặc áo len kem ngồi lặng bên lò sưởi, chú Tư đứng ở góc, đôi tay giấu sau lưng, ống tay áo đen sẫm hơn thường lệ như bị ướt. Từ 23:10 đến 23:20 tôi đi lấy thêm nến ở tủ chăn khăn đầu cầu thang phụ tầng hai, tiện ghé phòng cởi chiếc áo len cardigan kem vắt lên ghế. 23:20 tôi quay lại. 23:28 tôi nói sẽ mang nến cho ông chủ, thật ra là muốn biết ông đã ngủ say chưa. Cửa thư phòng không khóa. Phòng tối, mùi dầu hỏa và mùi bấc cháy còn nồng. Ông nằm sấp cạnh két mở. Tôi chạm vào tay ông, đã nguội. Tôi hét lên. Trong nửa phút trước khi mọi người chạy tới, tôi kịp liếc vào két: phong bì xanh, vàng và nâu vẫn còn đủ, chỉ ngăn trên có một khoảng trống như vừa có tờ giấy bị lấy ra. Phong bì của ba tôi nằm cách tay tôi một gang, và tôi đã không dám lấy.",
      "Tôi không giết ông ta, dù bảy năm nay tôi đã mơ đến cái chết của ông ta không biết bao nhiêu lần. Nói ra chuyện đứng nghe trộm lúc 22:35 thì tôi phải giải thích vì sao, và mọi chuyện sẽ dẫn đến tên thật của tôi. Nhưng tôi cũng biết một điều: từ 22:38 đến 22:47 tôi ngồi với chú Tư trong bếp, và lúc tôi đi, chú vẫn ngồi một mình bên bếp lò, tay mân mê chén rượu, mắt nhìn về phía hành lang đông. Đêm nay tôi phải cầm được phong bì nâu, không để ai biết tôi là con gái của ai, và nếu được, để kẻ giết người phải trả giá thay vì một người vô tội."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ông Thịnh (+3 điểm).",
      "Lấy được phong bì màu nâu trong két sắt thư phòng (danh sách công nhân ngộ độc năm 1989 và giấy chứng tử của ba tôi), và cuối ván nó đang nằm trong tay tôi (+2 điểm).",
      "Giữ kín căn phòng của tôi: tấm ảnh ba tôi và giấy khai sinh ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
     ]
    },
    {
     "id": "NV5",
     "name": "Mai Văn Tư",
     "short": "Chú Tư",
     "age": 58,
     "gender": "nam",
     "role": "Quản gia, làm cho nhà họ Lương 32 năm",
     "look": "Áo đen quản gia",
     "room": "Phòng Tư",
     "color": "#6f7a68",
     "story": [
      "Tôi là Mai Văn Tư, năm mươi tám tuổi, quản gia nhà họ Lương. Tôi vào làm ở đây từ năm hai mươi sáu tuổi, tính đến nay đã ba mươi hai năm. Tôi thuộc từng tiếng kẹt của cánh cửa, từng bậc thang kêu cót két, từng tiếng chuông của chiếc đồng hồ quả lắc trong thư phòng. Tối nào đúng 18 giờ tôi cũng lên dây nó và chỉnh giờ theo đài, rồi ghi vào sổ công việc. Hai chục năm nay nó chưa sai một phút.",
      "Cậu Quân do tay tôi bế từ lúc còn đỏ hỏn. Bà Ngân mất rồi, ông chủ bận bịu, nên cậu lớn lên bên cạnh tôi nhiều hơn bên cha. Cậu hư thì tôi biết, nhưng với tôi cậu vẫn là thằng bé hay trốn ra vườn trà. Ông chủ nghiêm khắc, nhưng ông từng cưu mang tôi lúc khó, cái ơn ấy tôi chưa bao giờ quên. Bà Lan thì tôi không ưa, người đàn bà bước vào nhà khi mộ bà Ngân cỏ còn chưa xanh. Bác sĩ Hiền thì tôi quen mấy chục năm. Cô Diệp hiền lành, dễ mến, tôi hay để phần cơm cho cô.",
      "Vợ tôi mất sớm, con trai tôi mất vì tai nạn, để lại thằng Bin. Năm 1994 thằng Bin bị bệnh tim, bác sĩ nói phải mổ ở Sài Gòn, không mổ thì không qua nổi năm. Tôi không có tiền. Tôi cũng không dám hỏi ông chủ, vì cả đời ông chưa cho ai vay một đồng. Thế là tôi làm cái việc cả đời tôi chưa từng nghĩ mình sẽ làm. Tôi lén đem bán chiếc bình men lam Chu Đậu thế kỷ 15 trong tủ kính hành lang cho một tay buôn đồ cổ, được mười tám cây vàng, rồi đặt vào đó một chiếc bình giả làm ở Bát Tràng. Thằng Bin được mổ, giờ nó chạy nhảy khỏe mạnh. Hai năm không ai hay biết. Đêm nào tôi cũng đi ngang cái tủ kính đó và cúi mặt xuống.",
      "Nếu chuyện này lộ ra, tôi thành thằng ăn cắp già trước mặt cậu Quân. Tôi sẽ đi tù, thằng Bin mới bảy tuổi không còn ai nuôi. Tôi đã hứa với con trai tôi trước khi nó nhắm mắt là sẽ nuôi thằng Bin nên người.",
      "Tối nay trong bữa ăn, ông chủ nói trước mặt mọi người: \"Tư, trước 11 giờ đêm nay mang cái bình Chu Đậu vào thư phòng, mai luật sư xem để định giá.\" Tôi cầm muôi canh mà tay run. 21:00 tôi mang ấm trà vào thư phòng, ông nhìn tôi rất lâu rồi nói: \"Trước 11 giờ mang cái bình vào đây. Rồi tao với mày nói chuyện.\" Ông biết rồi. Tôi chắc chắn ông biết rồi.",
      "Tôi rửa bát đến 21:50 thì bà Lan xuống bếp tự pha trà gừng, không cho tôi đụng tay vào. Tôi thấy bà lấy từ túi áo ra một gói giấy nhỏ, quay lưng về phía tôi. Từ 22:00 đến 22:30 tôi ngồi trong phòng riêng sau bếp, uống mấy chén rượu cho có gan. 22:00 nghe chuông đồng hồ. 22:20 nghe cửa sau bếp kẹt mở, có ai đó ra ngoài. 22:30 tôi ra bếp đun nước. 22:38 cô Diệp vào xin nước nóng rồi ngồi lại nói chuyện, cô có vẻ bồn chồn lắm. 22:45 cậu Quân vào cửa sau, ướt như chuột lột, giày đầy bùn, xin tôi đừng nói với ai. Tôi gật đầu, như mọi lần. 22:47 cô Diệp về phòng, cậu Quân lên lầu, tôi ngồi lại một mình. Tôi nghĩ đến thằng Bin, và tôi quyết định vào quỳ trước ông chủ mà thú tội, xin ông cho tôi đi làm trả dần.",
      "22:50 mất điện. Tôi thắp một cây nến, đi qua phòng ăn, phòng khách vắng tanh, sang hành lang đông. 22:52 tôi gõ khẽ rồi đẩy cửa thư phòng. Ông chủ đã tự thắp ngọn đèn dầu trên bàn, que diêm còn bốc khói. Ông ngồi lả trong ghế bành, giọng lè nhè như người say ngủ. Tôi quỳ xuống, kể hết: cái bình, mười tám cây vàng, thằng Bin. Ông nghe xong chỉ cười khan: \"Tao biết từ năm ngoái rồi, Tư. Mai mày sẽ biết tao định làm gì với mày.\" Rồi ông chống tay đứng dậy, lảo đảo đi tới két sắt, xoay mã, cúi xuống lấy ra một tờ giấy.",
      "Tôi chỉ nghe thấy \"mai\" và \"làm gì với mày\". Tôi nghĩ đến công an, đến cái còng, đến thằng Bin đứng khóc ở cổng trại giam. Tôi nghĩ tờ giấy ấy là thứ ông sẽ đưa cho công an sáng mai. Tôi không biết mình đã cầm chiếc chặn giấy hình con nghê lên từ lúc nào. Khoảng 22:53, tôi đánh vào sau đầu ông, phía bên phải. Ông đổ sụp xuống trước két, tờ giấy vẫn nắm chặt trong tay, đè dưới ngực. Tôi không dám lật ông lên.",
      "Ba mươi hai năm hầu hạ dạy tôi làm việc gì cũng phải gọn. Tôi lau chặn giấy bằng khăn tay rồi ném xuống gầm bàn. Tôi thổi tắt ngọn đèn dầu: nếu người ta thấy đèn đã thắp, người ta sẽ biết ông còn sống sau lúc mất điện, mà sau lúc mất điện thì chỉ có tôi lang thang với cây nến. Rồi tôi nhìn chiếc đồng hồ quả lắc mà tối nào tôi cũng lên dây. Tôi hiểu nó hơn ai hết. Tôi vặn kim tới 23:15 rồi lấy một tờ giấy nháp trong sọt rác chèn cho quả lắc đứng yên. Đến 11 giờ, cả nhà sẽ ngồi ở phòng khách mà không nghe chuông. Thế nào cũng có người nhận ra đồng hồ bị dừng từ trước, rồi đoán ông chết từ trước lúc mất điện, đúng lúc tôi đang ngồi trong bếp với cô Diệp.",
      "22:54 tôi ra hành lang, mở tủ kính lấy cái bình giả. 22:55, trước cửa thư phòng, tôi buông tay cho nó rơi xuống sàn đá, rồi gõ cửa thật to, gọi thật to: \"Ông ơi, con lỡ tay làm vỡ bình.\" Tôi muốn cả nhà nghe thấy tôi đứng ở ngoài cánh cửa ấy. 22:58 tôi về phòng khách, giấu hai bàn tay sau lưng. Bà Lan bảo đừng làm phiền ông chủ, tôi vâng dạ. 23:00 cậu Quân và cô Diệp xuống. Từ 23:05 đến 23:25 tôi nói ra nhà kho sau bếp tìm đèn bão; tôi vục tay và ống áo vào thùng nước mưa ở đó mà kỳ cọ, rồi về phòng thay áo khác, treo chiếc áo ướt sau cửa. 23:25 tôi quay lại phòng khách, năm phút sau thì nghe cô Diệp hét.",
      "Trước mặt mọi người, câu chuyện của tôi phải là: \"22:47 đến 22:52 tôi ngồi một mình trong bếp. 22:52 tôi thắp nến, lên hành lang lấy cái bình, 22:55 lỡ tay đánh rơi trước cửa thư phòng. Tôi gõ cửa, không ai trả lời, khe cửa tối om. Tôi chưa hề bước vào.\" Và tôi sẽ là người nói ra rằng cả nhà không ai nghe chuông 11 giờ, vì một ông quản gia ba mươi hai năm thì phải nhận ra điều đó. Nhưng tôi biết còn những kẽ hở: ngọn đèn dầu tôi thổi tắt, giọt sáp nến của tôi, chiếc áo ướt sau cửa phòng tôi, tờ giấy ông nắm chặt dưới ngực, và bàn tay tôi lúc mở tủ kính có sạch không, tôi không dám chắc. Tôi đã giết ông chủ, người từng cưu mang tôi. Đêm nay không ai được biết điều đó, vì thằng Bin."
     ],
     "missionsText": [
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
      "Khi bỏ phiếu, đa số mọi người tin rằng ông chủ chết trước lúc mất điện 22:50 (+2 điểm).",
      "Giữ kín căn phòng của tôi: biên nhận bán bình, giấy ra viện của thằng Bin và chiếc áo ướt sau cửa. Ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
     ],
     "culprit": true
    }
   ],
   "cards": {
    "scene": [
     {
      "id": "V1-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thi thể",
      "text": "Ông Thịnh nằm sấp trước két sắt mở hé, đầu hướng vào két. Vết thương sâu ở sau đầu, lệch về bên phải. Không có dấu vật lộn. Dưới gầm bàn có chiếc chặn giấy bằng đồng hình con nghê, nặng chừng 1,5 kg, đáy dính máu, có vẻ đã bị lau qua. Két sắt mở hé, bên trong còn đủ ba phong bì xanh, vàng và nâu; ngăn trên có một vệt sạch bụi hình chữ nhật cỡ một tờ giấy gấp, như vừa có thứ bị lấy ra.",
      "kind": "Then chốt",
      "gm": "Bị đánh từ phía sau, vết bên phải: người ra tay thuận tay phải. Thứ bị lấy ra khỏi két là tờ giấy ông Thịnh nắm trong tay (T-01)."
     },
     {
      "id": "V1-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đồng hồ quả lắc",
      "text": "Kim chỉ 23:15. Quả lắc đứng yên; giữa quả lắc và thành hộp có chèn một mẩu giấy gấp nhỏ. Mặt kính nguyên, đồng hồ không đổ.",
      "kind": "Then chốt",
      "gm": "Đồng hồ bị dừng có chủ ý. Giờ 23:15 là giả."
     },
     {
      "id": "V1-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đèn dầu",
      "text": "Đèn dầu trên bàn đã tắt, nhưng bấc cháy đen, thông phong còn ám khói, mùi dầu hỏa nồng. Hộp diêm mở, một que diêm đã quẹt nằm cạnh. Trên thảm cạnh bàn có mấy giọt sáp nến trắng, còn mềm. Lò sưởi đã tắt, tro nguội.",
      "kind": "Then chốt",
      "gm": "Đèn được thắp sau lúc mất điện 22:50 rồi bị thổi tắt: ông Thịnh còn sống sau 22:50. Sáp nến: có người cầm nến vào thư phòng sau khi mất điện (ai cầm nến tối nay: Tư, Lan)."
     }
    ],
    "r1": [
     {
      "id": "V1-04",
      "star": false,
      "loc": "Thư phòng",
      "title": "Cốc trà gừng",
      "text": "Cốc trà gừng mật ong đã cạn. Đáy cốc còn một lớp cặn bột trắng, mùi đắng của thuốc.",
      "kind": "Nhiễu",
      "gm": "Ông Thịnh uống hết trà có thuốc ngủ của Lan nên ngủ gật trong ghế, không bật dậy được khi mất điện ngay mà sau đó mới thắp đèn."
     },
     {
      "id": "V1-06",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản đánh máy",
      "text": "Tờ \"VIỆC SÁNG 25/12\": 9:00 Luật sư Phạm, ký di chúc mới, đưa luật sư phong bì vàng. 10:00 Nói với Quân chuyện mẹ nó năm 1986, bác sĩ Hiền phải có mặt. 11:00 Tư: chuyện cái bình. 14:00 Gọi Cầu Đất hỏi lô đất 20 ha, ai đã đến xem? Phong bì nâu: gửi luật sư mang về Sài Gòn.",
      "kind": "Động cơ",
      "gm": "Cho cả năm người một động cơ."
     },
     {
      "id": "V1-08",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Mảnh bình vỡ",
      "text": "Mảnh gốm men lam vương đầy sàn trước cửa thư phòng, có vài giọt sáp nến. Một mảnh đáy in mực xanh: \"Bát Tràng 1993\". Trên một mảnh lớn có dấu đầu ngón tay màu nâu đỏ đã khô.",
      "kind": "Động cơ",
      "gm": "Bình Chu Đậu là đồ giả. Người cầm bình lúc 22:55 có máu trên tay."
     },
     {
      "id": "V1-09",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Cầu thang phụ",
      "text": "Tay vịn cầu thang phụ (nối hành lang đông với tầng 2) phủ một lớp bụi mỏng, có vài dấu tay mới, khô, sạch.",
      "kind": "Then chốt",
      "gm": "Có người đi cầu thang phụ tối nay (Hiền lúc 22:25 và 22:48), nhưng không có máu: hung thủ không lên tầng 2 bằng lối này."
     },
     {
      "id": "V1-10",
      "star": false,
      "loc": "Vườn",
      "title": "Dấu giày",
      "text": "Dưới cửa sổ thư phòng có dấu giày nam cỡ lớn in trên bùn đỏ, mũi giày quay vào cửa sổ, rồi đi tiếp về phía cửa sau bếp. Cửa sổ vẫn cài chốt từ bên trong, rèm hở một khe, bậu cửa khô ráo: người này chỉ đứng ngoài nhìn vào.",
      "kind": "Nhiễu",
      "gm": "Của Quân, lúc nhìn trộm qua khe rèm. Cửa cài trong nên không ai vào thư phòng từ vườn."
     },
     {
      "id": "V1-11",
      "star": false,
      "loc": "Vườn",
      "title": "Cổng sau",
      "text": "Ở cổng sau có một đầu lọc thuốc lá Jet còn mới, đúng loại Quân hút cả tối ở phòng khách, và vết bánh xe máy lạ trên đất ướt, như vừa có người đi xe máy tới rồi quay về.",
      "kind": "Nhiễu",
      "gm": "Quân ra cổng sau gặp người đòi nợ (Hai Sẹo). Nối với giấy nợ ở phòng Quân."
     },
     {
      "id": "V1-13",
      "star": false,
      "loc": "Bếp",
      "title": "Sổ công việc của chú Tư",
      "text": "\"24/12. 18:00 lên dây, chỉnh giờ đồng hồ thư phòng theo đài, đúng giờ. Đồng hồ đánh chuông mỗi giờ, một tiếng mỗi nửa giờ.\"",
      "kind": "Then chốt",
      "gm": "Đồng hồ chạy đúng, không có chuông 23:00 nên đồng hồ bị dừng trước 23:00. Nhưng sổ do chính Tư ghi, và người hiểu chiếc đồng hồ nhất là Tư."
     },
     {
      "id": "V1-14",
      "star": false,
      "loc": "Phòng khách",
      "title": "Gói giấy cạnh lò sưởi",
      "text": "Trong sọt rác cạnh lò sưởi phòng khách có một gói giấy nhỏ vo tròn, còn dính bột trắng. Giấy in tên một nhà thuốc ở Đà Lạt và dòng \"Đơn của bà Hà Thu Lan\".",
      "kind": "Nhiễu",
      "gm": "Lan bỏ thuốc ngủ vào trà gừng lúc 22:00 khi đi ngang phòng khách. Thuốc làm ông Thịnh buồn ngủ, không phải thứ giết ông."
     },
     {
      "id": "V1-15",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Tủ kính",
      "kind": "Động cơ",
      "text": "Tủ kính ở hành lang đông còn một chỗ trống trên đế gỗ, tấm nhãn đồng ghi \"Bình men lam Chu Đậu, thế kỷ 15\". Chốt tủ có vết cạy cũ đã được đánh xi che lại. Lớp bụi dưới đế bình mỏng hơn hẳn các ngăn khác, như chiếc bình từng bị nhấc ra rồi đặt cái khác vào. Trên núm chốt tủ có một vệt nâu đỏ nhỏ, như ai đó vừa mở tủ bằng bàn tay vấy máu.",
      "gm": "Người lấy bình ra lúc 22:54 đã có máu trên tay, tức là án mạng xảy ra TRƯỚC khi bình được lấy. Tư là người lấy bình."
     },
     {
      "id": "V1-16",
      "star": false,
      "loc": "Bếp",
      "title": "Hai chiếc chén",
      "kind": "Hỗ trợ",
      "text": "Trên bàn bếp có ấm nước gần cạn và hai chiếc chén: một chén nước gừng còn vết son môi nhạt, một chén rượu thuốc. Hai chiếc ghế kéo sát nhau cạnh bếp lò. Cây nến trên bàn cháy dở, sáp chảy thành vệt dài.",
      "gm": "Diệp và Tư ngồi cùng nhau trong bếp từ 22:38 đến 22:47, làm chứng cho nhau đúng lúc án mạng xảy ra."
     }
    ],
    "twist": [
     {
      "id": "T-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Lật thi thể",
      "text": "Khi lật thi thể để đặt lên sofa, mọi người thấy dưới ngực ông Thịnh, trong bàn tay phải nắm chặt, là một tờ giấy gấp tư, chữ ông Thịnh: \"Cho thằng Bin, cháu chú Tư, 5 cây vàng chữa bệnh. Đưa Tư sáng 25. Chuyện cái bình bỏ qua.\"",
      "kind": "Then chốt",
      "gm": "Ông Thịnh lấy tờ giấy này ra khỏi két để đưa cho Tư. Người cuối cùng gặp ông là Tư."
     },
     {
      "id": "T-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thư bệnh viện",
      "text": "Trong túi áo gi-lê của ông Thịnh: thư của Bệnh viện Chợ Rẫy, ngày 2/12/1996: \"Ung thư gan giai đoạn cuối, tiên lượng 3 đến 6 tháng.\"",
      "kind": "Động cơ",
      "gm": "Giải thích vì sao ông muốn nói hết sự thật. Hiền không phải người khám cho ông."
     },
     {
      "id": "T-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản nháp di chúc mới",
      "text": "Trong ngăn kéo bàn: \"Quân thừa kế đồn điền, với điều kiện không bán đất trong 10 năm. Lan: căn nhà ở Sài Gòn, không gì thêm. Một phần ba vàng và tiền: cho con gái của Nguyễn Văn Bảy, công nhân đồn điền mất năm 1989, để chuộc lỗi. Tư: 5 cây vàng cho thằng Bin chữa bệnh.\"",
      "kind": "Động cơ",
      "gm": "Tư được 5 cây vàng: ông Thịnh đã tha cho Tư. Lan mất gần hết. Bất ngờ cho Diệp."
     }
    ],
    "r2": [
     {
      "id": "V2-01",
      "star": true,
      "loc": "Thư phòng",
      "title": "Sổ tay da",
      "text": "Rơi khuất dưới gầm bàn. Trang cuối, nét bút máy: \"24/12. 22h30 — D. Phải nói cho xong, trước khi Quân nghe từ người khác.\"",
      "kind": "Then chốt",
      "gm": "D là \"Doctor\". Hiền ở thư phòng 22:30 đến 22:48, nhưng ông Thịnh còn sống sau 22:50 (đèn dầu được thắp). Mồi nghi Hiền."
     },
     {
      "id": "V2-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Mẩu giấy chèn quả lắc",
      "text": "Mở ra là một tờ nháp đánh máy bị vò, cùng nội dung tờ \"Việc sáng 25/12\" nhưng gõ sai vài chữ. Sọt rác thư phòng còn mấy tờ giống hệt.",
      "kind": "Nhiễu",
      "gm": "Giấy nháp có sẵn tại chỗ. Mồi nghi Diệp."
     },
     {
      "id": "V2-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì vàng",
      "text": "Báo cáo thám tử: bà Lan thường xuyên gặp anh Khoa, nhạc công ở Sài Gòn; ba năm qua chuyển cho anh ta khoảng 40 cây vàng.",
      "kind": "Động cơ",
      "gm": "Bí mật của Lan."
     },
     {
      "id": "V2-04",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì nâu",
      "text": "Ghi \"Cầu Đất 1989\". Danh sách 7 công nhân ngộ độc sau đợt phun thuốc tháng 8/1989, một người chết: Nguyễn Văn Bảy. Kèm bản sao giấy chứng tử ghi \"sốt rét\", chữ ký: BS Đỗ Văn Hiền.",
      "kind": "Động cơ",
      "gm": "Nối Hiền với chuyện 1989, cho thấy ông Thịnh nắm thóp Hiền."
     },
     {
      "id": "V2-05",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giày và áo khoác",
      "text": "Dưới gầm giường: đôi giày da cỡ 42 ướt sũng, đế bám bùn đỏ. Áo khoác dạ nâu treo trên ghế, ướt, đủ cúc (cúc sừng 4 lỗ). Đồng hồ đeo tay trên bàn, dây mòn theo kiểu đeo tay phải.",
      "kind": "Hỗ trợ",
      "gm": "Quân ra vườn. Cúc 4 lỗ khác cúc ở T-01. Đeo đồng hồ tay phải: thuận tay trái."
     },
     {
      "id": "V2-06",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giấy ủy quyền",
      "text": "Giấy ủy quyền bán 20 ha đất ở Cầu Đất ngày 10/12/1996, ký tên Lương Bá Thịnh, nét chữ ký nghiêng khác thường. Kèm mảnh giấy: \"Hai Sẹo: 60 cây. Hạn cuối Tết.\"",
      "kind": "Động cơ",
      "gm": "Bí mật của Quân."
     },
     {
      "id": "V2-07",
      "star": false,
      "loc": "Phòng Lan",
      "title": "Vỉ thuốc và thư",
      "text": "Vỉ Diazepam 5 mg, đơn của BS Đỗ Văn Hiền, vỉ mới mở hôm qua đã mất 3 viên. Thư viết dở: \"Anh Khoa yêu, sau Tết em sẽ rời khỏi ngôi nhà này. Chỉ cần lấy lại được cái phong bì...\"",
      "kind": "Động cơ",
      "gm": "1 viên đêm qua, 2 viên tối nay."
     },
     {
      "id": "V2-08",
      "star": false,
      "loc": "Phòng Hiền",
      "title": "Áo len và lá thư dở",
      "text": "Chiếc áo len cardigan màu kem cỡ lớn treo trên móc, đủ năm cúc sừng, khô ráo, không một vết bẩn. Trên bàn có lá thư viết dở, nét chữ run: \"Quân, chú có lỗi với mẹ con. Chú không mong con tha thứ...\". Lò sưởi nhỏ nguội lạnh, không có tro mới.",
      "kind": "Then chốt",
      "gm": "Hiền có tội với bà Ngân nhưng áo sạch, không đốt gì: không phải hung thủ."
     },
     {
      "id": "V2-10",
      "star": false,
      "loc": "Phòng Diệp",
      "title": "Ảnh và giấy tờ",
      "text": "Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\". Đèn pin và đôi găng tay vải để sẵn. Trên lưng ghế vắt một chiếc áo len cardigan màu kem cỡ nhỏ, đủ cúc, khô và sạch.",
      "kind": "Then chốt",
      "gm": "Diệp là con ông Bảy và định mở két, nhưng không liên quan án mạng."
     },
     {
      "id": "V2-11",
      "star": false,
      "loc": "Phòng Tư",
      "title": "Biên nhận",
      "text": "Biên nhận viết tay: \"Nhận bình men lam Chu Đậu, 18 cây vàng, 6/1994.\" Kèm giấy ra viện Bệnh viện Nhi Đồng 1 của bé Mai Văn Bin, mổ tim tháng 7/1994. Sau cửa treo chiếc áo đen quản gia, ống tay phải ướt sũng như vừa vò trong nước lạnh, đường chỉ cổ tay còn ám màu hồng nhạt. Trong túi áo là chiếc khăn tay gấp vội, loang vệt nâu.",
      "kind": "Then chốt",
      "gm": "Bí mật bình Chu Đậu của Tư, và chiếc áo Tư mặc lúc ra tay, đã giặt vội ở nhà kho 23:05 đến 23:25."
     },
     {
      "id": "V2-12",
      "star": true,
      "loc": "Hành lang tầng 2",
      "title": "Vị trí các phòng",
      "text": "Cửa phòng bà Lan và phòng khách của bác sĩ Hiền đối diện nhau, cách đầu cầu thang phụ ba bước. Sàn gỗ thông cũ, bước lên là kêu cót két. Ngồi trong phòng bà Lan nghe rõ ai đi lại ngoài hành lang.",
      "kind": "Hỗ trợ",
      "gm": "Lan nghe Hiền về phòng lúc 22:50 và đi xuống lúc 22:54: Hiền không ở tầng dưới lúc 22:50 đến 22:54."
     },
     {
      "id": "V2-14",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì xanh",
      "kind": "Động cơ",
      "text": "Ghi \"1986\". Giấy tờ viết tay của ông Thịnh: đêm 14/3/1986 bác sĩ Hiền say rượu, tiêm cho bà Ngân liều thuốc gấp mười, rồi ký giấy chứng tử ghi nhồi máu cơ tim. Kèm vỏ ống thuốc cũ.",
      "gm": "Bí mật của Hiền. Động cơ mạnh nhưng phong bì vẫn còn trong két."
     }
    ]
   },
   "ballot": {
    "culprit": {
     "label": "Ai là hung thủ?",
     "answer": "NV5"
    },
    "time": {
     "label": "Ông Thịnh chết trước hay sau lúc mất điện 22:50?",
     "options": [
      {
       "id": "before",
       "text": "Trước 22:50"
      },
      {
       "id": "after",
       "text": "Sau 22:50"
      }
     ],
     "answer": "after",
     "scoreText": "Đúng thời điểm (sau 22:50)"
    },
    "motive": {
     "label": "Động cơ của hung thủ là gì?",
     "options": [
      {
       "id": "m1986",
       "text": "Che giấu cái chết của bà Ngân năm 1986"
      },
      {
       "id": "vase",
       "text": "Che giấu chuyện bán trộm bình Chu Đậu"
      },
      {
       "id": "m1989",
       "text": "Trả thù cho cái chết của công nhân năm 1989"
      },
      {
       "id": "affair",
       "text": "Ngăn bí mật ngoại tình và tiền bạc bị lộ"
      }
     ],
     "answer": "vase"
    }
   },
   "scoring": {
    "innocent": {
     "culprit": 3,
     "time": 1,
     "motive": 1
    },
    "missions": {
     "NV1": [
      {
       "type": "cardHidden",
       "card": "V2-06",
       "pts": 2,
       "text": "Giữ kín được giấy ủy quyền bán đất giả chữ ký"
      },
      {
       "type": "notTopVoted",
       "who": "NV1",
       "pts": 1,
       "text": "Quân không bị nhiều phiếu nhất"
      }
     ],
     "NV2": [
      {
       "type": "cardHidden",
       "card": "V2-03",
       "pts": 2,
       "text": "Giữ kín được báo cáo thám tử trong phong bì vàng"
      },
      {
       "type": "notTopVoted",
       "who": "NV2",
       "pts": 1,
       "text": "Bà Lan không bị nhiều phiếu nhất"
      }
     ],
     "NV3": [
      {
       "type": "cardHidden",
       "card": "V2-14",
       "pts": 2,
       "text": "Giữ kín được phong bì xanh chuyện năm 1986"
      },
      {
       "type": "notTopVoted",
       "who": "NV3",
       "pts": 1,
       "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"
      }
     ],
     "NV4": [
      {
       "type": "holdsCard",
       "card": "V2-04",
       "pts": 2,
       "text": "Cuối ván đang giữ phong bì nâu"
      },
      {
       "type": "cardHidden",
       "card": "V2-10",
       "pts": 1,
       "text": "Giữ kín được ảnh ba và giấy khai sinh"
      }
     ],
     "NV5": [
      {
       "type": "notTopVoted",
       "who": "NV5",
       "pts": 5,
       "text": "Chú Tư không bị nhiều phiếu nhất"
      },
      {
       "type": "majority",
       "q": "time",
       "value": "before",
       "pts": 2,
       "text": "Đa số tin ông Thịnh chết trước 22:50"
      },
      {
       "type": "cardHidden",
       "card": "V2-11",
       "pts": 1,
       "text": "Giữ kín được biên nhận và chiếc áo ướt"
      }
     ]
    }
   },
   "solution": {
    "summary": "Hung thủ là chú Mai Văn Tư. Ông Thịnh chết lúc khoảng 22:53, SAU khi mất điện. Tư vào thư phòng thú tội chuyện bán trộm bình Chu Đậu, tưởng ông chủ sắp gọi công an nên đánh chết ông, rồi thổi tắt đèn và dừng đồng hồ ở 23:15 để mọi người tưởng ông chết trước 22:50, lúc Tư đang ngồi trong bếp với Diệp.",
    "chain": [
     [
      "Giờ 23:15 là giả, nhưng chưa xong",
      "Quả lắc bị chèn giấy (V1-02), không ai nghe chuông 23:00 (V1-13). Người chơi cũ sẽ dừng ở đây và kết luận ông chết trước 22:50. Đó chính là điều hung thủ muốn."
     ],
     [
      "Ông Thịnh còn sống sau 22:50",
      "Đèn dầu đã được thắp rồi bị thổi tắt, que diêm đã quẹt (V1-03): chỉ cần thắp đèn khi đã mất điện. Cốc trà cạn (V1-04): ông uống hết thuốc ngủ nên gà gật trong ghế. Hiền rời đi 22:48 khi ông còn sống và két đã khóa (lời Hiền), lúc phát hiện xác két lại mở."
     ],
     [
      "Ai vào thư phòng sau 22:50",
      "Sáp nến còn mềm trên thảm (V1-03): người cầm nến. Hiền cầm đèn pin, Lan còn ở trên lầu đến 22:58 (lời Hiền, V2-12). Tư cầm nến đi khắp tầng dưới từ 22:52."
     ],
     [
      "Xác nhận Tư",
      "Vệt máu trên chốt tủ kính (V1-15) và dấu ngón tay máu trên mảnh bình (V1-08): người lấy bình lúc 22:54 đã có máu trên tay, tức án mạng xảy ra trước khi bình bị lấy, và Tư là người lấy bình. Áo đen ướt, khăn tay vệt nâu trong phòng Tư (V2-11). Tờ giấy dưới ngực nạn nhân là để đưa cho Tư (T-01). Tư nói khe cửa tối om là thật, vì chính Tư vừa thổi tắt đèn."
     ],
     [
      "Loại trừ",
      "Quân thuận tay trái (V2-05), lên lầu từ 22:47. Diệp ở cánh tây với đèn pin. Phong bì xanh, vàng, nâu còn đủ trong két (V1-01): hung thủ không vào để lấy bí mật của mình."
     ],
     [
      "Động cơ",
      "Bình Chu Đậu là đồ giả Bát Tràng (V1-08, V1-15), biên nhận bán bình (V2-11), \"11:00 Tư: chuyện cái bình\" (V1-06). Bi kịch: ông Thịnh đã tha thứ và để lại 5 cây vàng cho thằng Bin (T-01, T-03)."
     ]
    ],
    "epilogue": [
     {
      "who": "NV3",
      "say": "Bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Đêm ấy ông quỳ xuống van xin người bạn sắp chết, rồi bước ra khỏi thư phòng lúc mười giờ bốn mươi tám, mang theo nỗi sợ, nhưng không mang theo máu.",
      "audio": "HSVIP2-epi-0",
      "mood": "calm"
     },
     {
      "who": "NV2",
      "say": "Bà Lan. Người tình ở Sài Gòn, bốn mươi cây vàng, và một gói thuốc ngủ trong cốc trà gừng. Bà chỉ muốn chồng ngủ say để lấy lại phong bì vàng. Nhưng khi bà gạt đi, anh Thịnh chắc ngủ rồi, đừng làm phiền, bà đã vô tình giữ cánh cửa thư phòng đóng lại cho kẻ giết người.",
      "audio": "epi-1",
      "mood": "calm"
     },
     {
      "who": "NV1",
      "say": "Quân. Nợ cờ bạc, một chữ ký giả, và một cuộc hẹn dưới mưa ở cổng sau. Anh đứng dưới cửa sổ thư phòng, và nhìn thấy cha mình lần cuối, vẫn còn sống, bên cạnh người bạn thân nhất của ông.",
      "audio": "HSVIP2-epi-2",
      "mood": "calm"
     },
     {
      "who": "NV4",
      "say": "Cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Cô vào nhà kẻ thù để tìm một tờ giấy. Nhưng ông Thịnh biết cô là ai từ lâu. Bản di chúc mới để lại cho cô một phần ba tài sản. Để chuộc lỗi.",
      "audio": "HSVIP2-epi-3",
      "mood": "calm"
     },
     {
      "who": "NV5",
      "say": "Và chú Tư. Ba mươi hai năm trung thành, một lần trộm. Mất điện, chú cầm nến vào thư phòng để thú tội. Ông chủ nói: tao biết từ năm ngoái rồi, rồi quay lưng mở két. Chú tưởng ông lấy giấy tờ gọi công an. Chiếc chặn giấy hình con nghê. Rồi chú thổi tắt đèn, vặn kim tới mười một giờ mười lăm, vì chú biết hơn ai hết: cả nhà sẽ nhận ra đồng hồ không đánh chuông. Thứ ông Thịnh nắm chặt trong tay đến lúc chết, là tờ giấy để lại năm cây vàng cho thằng Bin.",
      "mood": "slow",
      "audio": "HSVIP2-epi-4"
     }
    ],
    "debrief": [
     "Bạn có dừng lại ở chiếc đồng hồ, như lần trước?",
     "Ngọn đèn dầu và chốt tủ kính: ai đã nhìn thấy mà bỏ qua?"
    ]
   }
  },
  "HSVIP3": {
   "title": "Đêm cuối ở biệt thự Hoa Sứ · Hồ sơ mở lại",
   "narration": {
    "intro": [
     {
      "sfx": "clockStrike",
      "say": "Có người trong các người đã từng ngồi bên lò sưởi này. Đã từng nghe chiếc đồng hồ dừng ở mười một giờ mười lăm.",
      "audio": "vip-intro-a",
      "mood": "whisper"
     },
     {
      "say": "Các người tưởng mình đã biết chuyện gì xảy ra đêm ấy. Hồ sơ này được mở lại. Đừng tin vào trí nhớ của mình.",
      "audio": "vip-intro-b",
      "mood": "slow"
     },
     {
      "pause": 1.0
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "pause": 1.2
     },
     {
      "say": "Đà Lạt. Đêm Giáng sinh, hai mươi bốn tháng mười hai, năm một nghìn chín trăm chín mươi sáu.",
      "audio": "intro-1",
      "mood": "slow"
     },
     {
      "say": "Bảy giờ tối, năm người ngồi vào bàn ăn cùng ông Lương Bá Thịnh, chủ đồn điền trà Thịnh Phát, trong biệt thự Hoa Sứ.",
      "audio": "intro-2"
     },
     {
      "sfx": "glass",
      "say": "Giữa bữa, ông gõ ly, và nói ba điều.",
      "audio": "intro-3"
     },
     {
      "voice": "old",
      "say": "Chín giờ sáng mai, luật sư Phạm từ Sài Gòn lên. Tôi sẽ lập di chúc mới.",
      "audio": "intro-4",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Trong nhà này, có người đã phản bội tôi. Có những chuyện từ mười năm trước. Quân, con cũng phải được biết. Sáng mai, mọi chuyện sẽ được nói ra.",
      "audio": "intro-5",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Tư. Trước mười một giờ đêm nay, mang cái bình Chu Đậu ở tủ kính hành lang vào thư phòng.",
      "audio": "intro-6",
      "mood": "old"
     },
     {
      "say": "Bữa ăn kết thúc trong im lặng. Ông Thịnh vào thư phòng, như mọi tối.",
      "audio": "intro-7",
      "mood": "slow"
     },
     {
      "sfx": "rainUp",
      "say": "Mười giờ mười lăm, mưa trái mùa đổ xuống. Gió rít qua rặng thông.",
      "audio": "intro-8"
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Mười giờ năm mươi, một cây thông đổ đè đường dây.",
      "audio": "intro-9",
      "mood": "tense"
     },
     {
      "sfx": "powerDown",
      "vfx": "blackout",
      "say": "Cả biệt thự chìm vào bóng tối. Điện thoại bàn câm lặng.",
      "audio": "intro-10",
      "mood": "slow"
     },
     {
      "sfx": "shatter",
      "say": "Mười giờ năm mươi lăm, dưới nhà vang lên một tiếng đồ vỡ.",
      "audio": "intro-11",
      "mood": "tense"
     },
     {
      "pause": 1.5
     },
     {
      "sfx": "scream",
      "vfx": "flash",
      "say": "Mười một giờ ba mươi. Cô Diệp hét lên.",
      "audio": "intro-13",
      "mood": "shock"
     },
     {
      "say": "Ông Thịnh nằm sấp trên sàn thư phòng, trước chiếc két sắt mở hé.",
      "audio": "intro-14",
      "mood": "slow"
     },
     {
      "sfx": "chime1",
      "say": "Chiếc đồng hồ quả lắc trong thư phòng dừng ở mười một giờ mười lăm. Bác sĩ Hiền khám dưới ánh nến, và nói: ông chết khoảng mười lăm đến hai mươi phút trước. Người còn ấm.",
      "audio": "intro-15",
      "mood": "slow"
     },
     {
      "say": "Cây đổ chắn đèo. Công an chỉ lên được khi trời sáng. Trước bình minh, các người phải tìm ra ai đã ra tay.",
      "audio": "intro-16",
      "mood": "slow"
     },
     {
      "pause": 0.8
     },
     {
      "say": "Và kẻ đó... đang ngồi cùng các người.",
      "audio": "intro-18",
      "mood": "whisper"
     }
    ],
    "read": [
     {
      "sfx": "clockStrike",
      "say": "Mỗi người hãy tìm một góc khuất, mở kịch bản của mình ra. Đọc một mình. Không ai được nói chuyện.",
      "audio": "read-0",
      "mood": "slow"
     },
     {
      "say": "Hãy nhớ: bạn được phép nói dối. Nhưng không bao giờ được bịa nội dung một manh mối đã công khai.",
      "audio": "read-1",
      "mood": "whisper"
     }
    ],
    "intros": [
     {
      "sfx": "fireCrackle",
      "say": "Mọi người tụ lại bên lò sưởi. Ngọn nến chập chờn. Lần lượt từng người, hãy nói mình là ai, và từ tám giờ rưỡi tới mười một giờ rưỡi, mình đã ở đâu.",
      "audio": "intros-0"
     }
    ],
    "search1": [
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Theo lời bác sĩ Hiền, ông Thịnh chết lúc mười một giờ mười lăm.",
      "audio": "search1-0",
      "mood": "slow"
     },
     {
      "say": "Công an sẽ tới khi trời sáng. Trước đó, các người có thể khám xét căn nhà. Ba điều đầu tiên, ai bước vào thư phòng cũng thấy.",
      "audio": "search1-1"
     },
     {
      "sfx": "paper",
      "say": "Thi thể. Chiếc đồng hồ quả lắc. Và ngọn đèn dầu trên bàn. Thẻ hiện trường đã được mở cho cả bàn.",
      "audio": "search1-2"
     },
     {
      "say": "Mỗi người được lục soát hai lần, ở thư phòng, hành lang đông, ngoài vườn, phòng khách hoặc nhà bếp.",
      "audio": "search1-3"
     }
    ],
    "talk1": [
     {
      "sfx": "clockStrike",
      "say": "Hết giờ khám xét. Hãy ngồi lại với nhau. Ai đang nói thật, ai đang che giấu điều gì?",
      "audio": "talk1-0",
      "mood": "tense"
     }
    ],
    "search2": [
     {
      "sfx": "wind",
      "say": "Gần một giờ sáng. Mọi người quyết định lật thi thể, để đặt ông lên sofa cho tử tế.",
      "audio": "search2-0",
      "mood": "slow"
     },
     {
      "sfx": "sting",
      "vfx": "flash",
      "say": "Và khi đó, dưới ngực ông Thịnh, có một thứ rơi ra.",
      "audio": "search2-1",
      "mood": "whisper"
     },
     {
      "sfx": "paper",
      "say": "Ba thẻ mới đã được mở cho cả bàn: thứ dưới ngực nạn nhân, lá thư trong túi áo, và bản nháp di chúc trong ngăn kéo.",
      "audio": "search2-2"
     },
     {
      "sfx": "doorCreak",
      "say": "Các phòng riêng trên tầng hai giờ đã mở. Mỗi người hai lượt. Không ai được lục phòng của chính mình.",
      "audio": "search2-3"
     }
    ],
    "talk2": [
     {
      "sfx": "clockStrike",
      "say": "Trời sắp sáng. Đây là lần thảo luận cuối cùng. Khi còn năm phút, mỗi người sẽ có một phút để nói ra kết luận của mình.",
      "audio": "talk2-0"
     }
    ],
    "vote": [
     {
      "sfx": "heartbeat",
      "say": "Đến lúc bỏ phiếu. Mỗi người một lá phiếu kín. Ai đã giết ông Lương Bá Thịnh?",
      "audio": "vote-0",
      "mood": "slow"
     }
    ],
    "reveal": [
     {
      "sfx": "dawn",
      "say": "Trời đã sáng. Tiếng xe công an vọng lên từ con đèo.",
      "audio": "reveal-0",
      "mood": "calm"
     }
    ]
   },
   "imgOwn": [
    "V1-04",
    "V2-04",
    "V2-08",
    "V2-09",
    "V2-10"
   ],
   "characters": [
    {
     "id": "NV1",
     "name": "Lương Minh Quân",
     "short": "Quân",
     "age": 35,
     "gender": "nam",
     "role": "Con trai duy nhất của ông Thịnh",
     "look": "Áo khoác dạ nâu",
     "room": "Phòng Quân",
     "color": "#b9894f",
     "story": [
      "Tôi là Lương Minh Quân, ba mươi lăm tuổi, đứa con trai duy nhất của Lương Bá Thịnh. Người ta nhìn vào thì thấy một cậu ấm sắp thừa kế cả một đồn điền trà. Không ai thấy một thằng con lớn lên dưới cái bóng của người cha không bao giờ hài lòng, kể cả với bàn tay trái tôi dùng để cầm đũa. Ông từng trói tay trái tôi vào lưng ghế suốt một mùa hè để bắt tôi viết tay phải. Tôi vẫn thuận tay trái. Có lẽ đó là lần duy nhất tôi thắng ông.",
      "Mẹ tôi, bà Ngân, mất tháng 3 năm 1986, năm tôi hai mươi lăm tuổi. Giấy chứng tử ghi nhồi máu cơ tim, do chú Hiền ký. Chú Hiền là bạn thân của cha, cũng là người lớn duy nhất trong nhà này từng ngồi nghe tôi nói. Mẹ mất chưa đầy hai năm, cha cưới bà Lan, một ca sĩ phòng trà chỉ hơn tôi bảy tuổi. Tôi chưa bao giờ gọi bà ta là mẹ, và tôi tin bà ta cưới cha vì tiền. Chú Tư, người quản gia, là người đã nuôi tôi từ lúc còn đỏ hỏn. Còn cô thư ký Diệp mới vào làm tám tháng thì kín như bưng. Tôi từng buông vài câu đùa với cô, cô nhìn tôi như nhìn người lạ.",
      "Tôi biết người ta nói gì về mình: học kinh tế bỏ dở, làm ăn ở Sài Gòn thua lỗ, rồi sa vào bài bạc. Họ nói đúng. Có điều họ không biết tôi đã lún sâu tới đâu. Tôi nợ Hai Sẹo, chủ sòng ở Sài Gòn, sáu mươi cây vàng. Người của Hai Sẹo không đòi nợ bằng giấy tờ. Tháng trước, đường cùng, tôi làm cái việc mà đến giờ nghĩ lại vẫn còn run tay: tôi giả chữ ký của cha trên giấy ủy quyền bán hai mươi héc-ta đất trà ở Cầu Đất. Người mua đã đặt cọc ba mươi cây, tôi đem trả bớt nợ. Ngày 26 họ lên xem đất. Nếu cha biết trước ngày đó, ông sẽ không la mắng đâu. Ông sẽ gọi công an, và tôi sẽ đi tù vì tội giả mạo giấy tờ. Vì vậy chuyện này tôi phải giấu bằng mọi giá. Nói ra bây giờ, khi cha vừa chết, thì tôi chẳng khác gì tự đeo bảng \"tôi có động cơ giết người\" lên cổ.",
      "Bữa tối nay cha gõ ly và tuyên bố mai lập di chúc mới. Ông nói trong nhà có kẻ phản bội, có những chuyện từ mười năm trước mà \"Quân, con cũng phải được biết\". Tôi ngồi chết lặng. Tôi chắc chắn ông đã biết chuyện đất, còn \"chuyện mười năm trước\" thì tôi không hiểu ông ám chỉ điều gì.",
      "Ăn xong, khoảng 20:30, tôi ngồi đánh cờ tướng với chú Hiền ở phòng khách. Chú mặc chiếc áo len màu kem quen thuộc nhưng đi cờ lơ đễnh, tay cầm quân hơi run, thua tôi liền hai ván. Đến 21:30 chú bảo mệt rồi lên phòng. Tôi ngồi lại uống rượu một mình. 21:45 tôi lấy hết can đảm vào thư phòng xin cha ba mươi cây vàng để khất nợ. Cha đập bàn, hét to tới mức chắc cả nhà đều nghe: \"Mày sẽ không có một xu!\" Lúc ông quay lưng đi, tôi làm một việc hèn hạ: tôi nhét cây bút máy Parker vàng trên bàn của ông vào túi. Tôi cần một thứ làm tin với người của Hai Sẹo. 21:55 tôi đóng sầm cửa đi ra.",
      "Tôi quay về phòng khách uống tiếp. Lúc chuông đồng hồ thư phòng điểm 10 giờ, tôi thấy bà Lan bưng một cốc nước nóng đi về phía thư phòng. Khoảng 22:10 bà quay ra, đi thẳng lên lầu, mặt căng như dây đàn. Hai mươi phút sau, khi mưa đã trút xuống, tôi lẻn ra bằng cửa sau bếp, cánh cửa kẹt kêu một tiếng làm tôi giật mình, rồi đội mưa ra cổng sau. Từ 22:25 đến 22:35 tôi đứng dưới mưa với tay chân của Hai Sẹo. Tôi đưa hắn cây bút, van xin khất nợ đến Tết. Hắn cười khẩy, nổ xe máy bỏ đi.",
      "Trên đường về, khoảng 22:38 đến 22:41, tôi dừng lại dưới cửa sổ thư phòng. Tôi sợ cha phát hiện mất bút, muốn biết ông còn thức không. Qua khe rèm, đèn trong phòng vẫn sáng. Cha đang cúi xuống trước két sắt, và ngay sau lưng ông có một người đứng sát, mặc áo màu sáng. Kính mờ hơi nước, mưa táp vào mặt, tôi không thấy rõ ai. Tôi chỉ nghĩ cha đang bàn chuyện với ai đó rồi vội bỏ đi. Đến giờ tôi vẫn tự hỏi, giá lúc ấy tôi gõ cửa sổ thì sao. Nhưng nếu kể ra điều này, tôi sẽ phải giải thích vì sao lại có mặt ngoài vườn giữa đêm mưa, và câu chuyện sẽ kéo đến cây bút, đến Hai Sẹo, đến tờ giấy ủy quyền.",
      "22:45 tôi vào bếp bằng cửa sau, ướt sũng, giày bê bết bùn. Chú Tư và cô Diệp đang ngồi trong bếp. Tôi xin chú Tư đừng nói với ai, chú gật đầu như mọi lần chú bao che cho tôi từ hồi bé. 22:47 tôi lên phòng bằng cầu thang chính, thay quần áo, nhét đôi giày dưới gầm giường. 22:50 điện tắt phụt. 22:55 dưới nhà có tiếng đồ vỡ rất lớn.",
      "Tôi xuống phòng khách lúc 23:00, đúng lúc chuông đồng hồ thư phòng điểm mười một tiếng vọng ra. Chú Hiền đã ngồi đó, vẫn chiếc áo len kem, mặt trắng bệch như vừa ốm dậy. Bà Lan, chú Tư và cô Diệp cũng có mặt. Chú Tư nói lỡ tay làm vỡ bình trước cửa thư phòng. Bà Lan vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Khoảng 23:05 bà nhờ tôi ra nhà xe nổ máy phát điện. Tôi ở đó một mình đến 23:25, máy hết dầu, không nổ. Tôi quay lại phòng khách được vài phút thì nghe cô Diệp hét lên ở thư phòng. Lúc chạy qua, tôi để ý cô chỉ mặc sơ mi xanh, chiếc áo len kem cô mặc suốt tối đã biến đâu mất, dù trời lạnh cắt da.",
      "Tôi không giết cha. Tôi hận ông, nhưng tôi không giết ông. Đêm nay tôi phải tìm ra ai đã làm, đồng thời giữ cho cái giá treo cổ mang tên tờ giấy ủy quyền không rơi xuống đầu mình."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ba tôi (+3 điểm).",
      "Giấu chuyện tôi giả chữ ký ba để bán 20 ha đất ở Cầu Đất. Tờ giấy ủy quyền đó cùng mảnh giấy nợ \"Hai Sẹo: 60 cây\" đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV2",
     "name": "Hà Thu Lan",
     "short": "Bà Lan",
     "age": 42,
     "gender": "nữ",
     "role": "Vợ kế, cưới năm 1988",
     "look": "Áo dài nhung đỏ đô",
     "room": "Phòng Lan",
     "color": "#a8323e",
     "story": [
      "Tôi là Hà Thu Lan, bốn mươi hai tuổi. Người ta gọi tôi là bà Thịnh, vợ kế của ông chủ đồn điền Thịnh Phát. Mười năm trước tôi còn đứng hát ở một phòng trà ở Sài Gòn, dưới ánh đèn vàng và những tràng vỗ tay. Năm 1988 tôi cưới anh Thịnh. Ai cũng bảo tôi đổi giọng hát lấy vàng. Có lẽ họ đúng một nửa. Nửa còn lại là tôi đã từng nghĩ mình được yêu. Chúng tôi không có con. Mấy năm nay, căn biệt thự này lạnh hơn cả sương Đà Lạt. Anh Thịnh nghiêm khắc, đa nghi, nhìn tôi như nhìn một món đồ trang trí đã cũ.",
      "Trong nhà này không ai đứng về phía tôi. Quân, con chồng tôi, không thèm giấu vẻ khinh bỉ. Chú Tư quản gia trung thành với Quân hơn với tôi. Còn cô thư ký Diệp trẻ trung, kín đáo, được anh Thịnh đối xử dịu dàng đến lạ. Tôi không ngây thơ đến mức không hiểu điều đó có thể có nghĩa là gì. Người duy nhất còn lịch sự với tôi là bác sĩ Hiền. Ông khám cho tôi, kê cho tôi thuốc an thần Diazepam 5 mg, mỗi tối một viên, vì đã nhiều năm tôi không ngủ được nếu không có nó.",
      "Tôi cũng có một điều để không ngủ được. Ba năm nay tôi có anh Khoa, một nhạc công ở Sài Gòn, người duy nhất còn nhìn tôi như một người đàn bà. Tôi đã rút dần khoảng bốn mươi cây vàng từ tiền của chồng để Khoa mở một phòng trà, cái phòng trà chúng tôi hứa sẽ cùng nhau đứng hát. Tháng trước tôi biết anh Thịnh thuê thám tử. Bản báo cáo nằm trong một phong bì vàng trong két sắt thư phòng. Tôi biết mã két là 1986, năm bà Ngân mất, vì từng đứng sau cửa nhìn anh mở. Nghĩ mà xem: ông ta dùng năm người vợ cũ chết làm mã két, còn tôi sống bên cạnh mười năm chẳng được nhớ đến. Nếu phong bì ấy đến tay luật sư, tôi sẽ ra đi tay trắng với cái danh đàn bà ngoại tình, lừa tiền chồng. Khoa cũng sẽ bị lôi vào. Còn nếu bây giờ người ta biết chuyện này, người vợ có tình nhân, sắp bị gạch tên khỏi di chúc, sẽ là người đầu tiên họ nhìn vào.",
      "Trong bữa tối, khi anh Thịnh nói \"trong nhà này có người đã phản bội tôi\", tôi biết đó là nói mình. Mai luật sư đến lúc 9 giờ. Tôi chỉ còn đêm nay.",
      "20:30 tôi về phòng trên tầng hai, viết dở một bức thư cho Khoa. 21:50 tôi xuống bếp tự pha một cốc trà gừng mật ong. Chú Tư đòi pha giúp, tôi gạt đi. Tôi quay lưng lại, đổ gói bột hai viên thuốc ngủ đã nghiền sẵn vào cốc, vo gói giấy ném vào sọt rác. Tôi không chắc lão Tư có thấy không. Kế hoạch rất đơn giản: anh Thịnh ngủ say, nửa đêm tôi vào mở két lấy phong bì vàng. Thuốc ngủ không giết ai. Tôi chỉ cần một đêm anh ta không mở mắt.",
      "22:00, lúc đi qua hành lang, tôi nghe chuông đồng hồ điểm 10 giờ và thấy Quân ngồi uống rượu ở phòng khách. Trong thư phòng, anh Thịnh nhấp vài ngụm rồi đặt cốc xuống, nhìn tôi: \"Ngày mai em sẽ biết anh biết những gì.\" 22:10 tôi ra về, cốc trà còn gần đầy. Tôi lo anh uống không đủ để ngủ say.",
      "Tôi lên phòng ngồi chờ trong bóng tối, tai dỏng từng tiếng động. Khoảng 22:25 tôi nghe cửa phòng bác sĩ Hiền, ngay đối diện phòng tôi, mở ra. Sàn gỗ kêu cót két theo bước chân đi về phía cầu thang phụ rồi xuống dưới. 22:50 điện vụt tắt. Đúng lúc ấy tôi nghe tiếng chân vội vã đi lên từ cầu thang phụ, rồi cánh cửa phòng đối diện đóng lại. Tôi ngồi yên trong bóng tối, lần mò tìm diêm. Khoảng 22:54 cửa phòng đối diện lại mở, bước chân ông Hiền đi về phía cầu thang chính, có ánh đèn pin lia qua khe cửa phòng tôi. Một phút sau dưới nhà có tiếng đồ vỡ rất lớn.",
      "22:58 tôi cầm nến xuống phòng khách. Bác sĩ Hiền đã ngồi đó với cây đèn pin, vẫn chiếc áo len kem lúc ăn tối, mặt trắng bệch. Ông bảo: \"Tôi vừa ở trên phòng xuống, mất điện quá.\" Rồi chú Tư bước vào, nói lỡ tay làm vỡ cái bình trước cửa thư phòng, gõ cửa mà không thấy ông chủ trả lời. Tim tôi thót lại. Tôi vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền anh ấy.\" Tôi sợ ai bước vào cũng sẽ thấy cốc trà. 23:00 Quân và cô Diệp xuống, chuông đồng hồ thư phòng điểm 11 giờ ngay lúc ấy, nghe rõ mồn một. 23:05 tôi nhờ Quân ra nhà xe nổ máy phát, để bớt người mà lẻn vào thư phòng.",
      "Nhưng tôi không đi đâu được. Từ 23:05 đến 23:30 bác sĩ Hiền ngồi lặng bên lò sưởi cạnh tôi, cứ nhìn đồng hồ đeo tay rồi thở dài như người chờ một bản án. Ông ngồi đó thì tôi không dám đứng dậy. Cô Diệp nói đi lấy nến từ 23:10, mười phút sau mới về, trên tay hai cây nến, người chỉ còn chiếc sơ mi xanh, tay áo sơ mi ướt đẫm như vừa rửa vội. Chiếc áo len kem cô mặc lúc tối đã không còn. Rồi 23:30 cô Diệp hét lên.",
      "Tôi đã bỏ thuốc vào cốc trà của chồng. Nhưng tôi thề có trời, tôi không giết anh ấy. Giờ đây tôi phải chứng minh điều đó mà không để cái phong bì vàng bị mở ra trước mặt mọi người."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết chồng tôi (+3 điểm).",
      "Giấu chuyện tôi qua lại với anh Khoa ở Sài Gòn. Anh Thịnh đã thuê thám tử theo dõi, bản báo cáo kèm ảnh chụp lén nằm trong phong bì màu vàng ở két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV3",
     "name": "Đỗ Văn Hiền",
     "short": "Bác sĩ Hiền",
     "age": 61,
     "gender": "nam",
     "role": "Bạn thân, bác sĩ riêng của gia đình 25 năm",
     "look": "Sơ mi kẻ, khoác áo len cardigan",
     "room": "Phòng Hiền",
     "color": "#cfc3a3",
     "story": [
      "Tôi là Đỗ Văn Hiền, sáu mươi mốt tuổi, bác sĩ. Cả vùng Đà Lạt này gọi tôi là \"ông bác sĩ hiền\", vừa theo tên, vừa theo tính. Hai mươi lăm năm tôi là bác sĩ riêng của nhà họ Lương. Tôi và Thịnh là bạn học từ thời còn đi chân đất. Vợ tôi mất đã lâu, tôi không có con, nên thằng Quân với tôi chẳng khác gì con ruột. Chính vì thế mà cái tội của tôi với nó mới nặng đến vậy.",
      "Tháng 3 năm 1986, bà Ngân, mẹ thằng Quân, lên cơn hen nặng giữa đêm. Tối hôm đó tôi đã uống rượu. Tôi vẫn đến, vẫn tiêm, và tôi tiêm nhầm liều gấp mười. Chị ấy đi trước khi trời sáng. Tôi ký giấy chứng tử ghi nhồi máu cơ tim bằng chính bàn tay đã cầm ống tiêm. Thịnh biết hết. Anh ta không tố cáo tôi. Anh ta làm điều còn tệ hơn: giữ lấy nó. Mười năm nay, hễ Thịnh cần một chữ ký bác sĩ là tôi phải ký. Năm 1989, một công nhân phun thuốc tên Nguyễn Văn Bảy chết vì ngộ độc thuốc trừ sâu ở đồn điền, và tôi đã ký tờ giấy ghi \"sốt rét\". Toàn bộ chuyện năm 1986 Thịnh cất trong một phong bì màu xanh, khóa trong két sắt thư phòng. Tôi sống mười năm như một con chó bị xích, và cái xích ấy nằm trong két.",
      "Việc tôi giấu không phải chỉ vì sợ đi tù. Nếu sự thật lộ ra, ba mươi năm làm nghề của tôi, từng ca đỡ đẻ, từng đêm thức trắng bên giường bệnh, sẽ chỉ còn lại một dòng: kẻ say rượu giết người rồi làm giấy tờ giả. Và thằng Quân, đứa duy nhất còn gọi tôi bằng hai tiếng \"chú Hiền\" bằng cả tấm lòng, sẽ biết người nó tin nhất đã giết mẹ nó. Điều đó tôi không chịu nổi.",
      "Trong bữa tối nay, Thịnh nói về \"những chuyện từ mười năm trước\" mà Quân phải được biết. Rồi anh ta ghé tai tôi: \"Mười giờ rưỡi qua thư phòng. Tôi có chuyện.\" Từ 20:30 đến 21:30 tôi ngồi đánh cờ với Quân ở phòng khách, trong chiếc áo len cardigan màu kem. Tôi không nhìn nổi ván cờ, tay cầm quân run lẩy bẩy, thua nó hai ván. 21:30 tôi viện cớ mệt để lên phòng và đi đi lại lại đến mòn cả sàn.",
      "22:25 tôi rời phòng, đi cầu thang phụ xuống hành lang đông để không ai thấy. 22:30 tôi bước vào thư phòng, đúng lúc đồng hồ quả lắc đánh một tiếng báo mười rưỡi. Thịnh nói anh ta bị ung thư gan, sống không quá nửa năm, sáng mai sẽ nói hết chuyện năm 1986 và năm 1989 với Quân và luật sư. Khoảng 22:40 anh ta mở két, lấy phong bì xanh ra đặt trước mặt tôi, rồi cúi xuống cất lại và khóa két. Tôi van xin. Ông bác sĩ sáu mươi mốt tuổi quỳ xuống van xin. Thịnh chỉ nói: \"Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\"",
      "Anh ta vừa nói vừa uống cạn cốc trà gừng bà Lan mang vào, rồi ngáp dài, ngả người vào ghế bành, mí mắt sụp xuống. Tôi là bác sĩ, tôi biết vị đắng ấy: thuốc an thần tôi kê cho bà Lan. Tôi không nói gì. 22:48 Thịnh phẩy tay bảo tôi về. Lúc tôi ra, anh ta còn sống, ngồi gà gật trong ghế, két đã khóa, đèn điện còn sáng. Tôi lên cầu thang phụ, vừa về tới phòng thì 22:50 điện tắt.",
      "Tôi ngồi trong bóng tối mấy phút, nghe bên phòng bà Lan có tiếng đi lại, tiếng lục lọi. 22:54 tôi cầm đèn pin đi xuống bằng cầu thang chính. Tới chiếu nghỉ thì 22:55 có tiếng vỡ rất lớn ở phía thư phòng, rồi tiếng gõ cửa và giọng Tư gọi to \"Ông ơi, con lỡ tay làm vỡ bình\", to đến mức tôi nghĩ cả nhà đều nghe. Tôi ngồi xuống phòng khách. 22:58 bà Lan cầm nến xuống, rồi Tư vào, nói gõ cửa không ai trả lời. Bà Lan gạt đi: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Tôi gật đầu theo. Tôi vừa thấy Thịnh gà gật trong ghế, tôi tin anh ta ngủ thật. 23:00 Quân và cô Diệp xuống, đồng hồ thư phòng điểm 11 giờ, tôi đếm đủ mười một tiếng. Từ 23:05 tôi ngồi bên lò sưởi cạnh bà Lan, không nói nổi câu nào. 23:10 cô Diệp cầm đèn pin đi lấy nến, đi về phía hành lang đông, 23:20 mới quay lại, mặt tái nhợt, không còn mặc áo len.",
      "23:30 cô Diệp hét lên. Tôi quỳ xuống bên người bạn của mình. Người còn ấm thật, máu ở vết thương chưa đông hết. Đồng hồ quả lắc dừng ở 23:15. Tôi nói: chết khoảng 15 đến 20 phút trước. Đó là lời của một bác sĩ, không phải lời của cái đồng hồ. Tôi ngửi thấy mùi thuốc an thần trong đáy cốc trà gừng và nói to điều đó lên. Rồi tôi thấy két sắt mở hé. Chưa đầy mười phút trước khi mất điện, chính mắt tôi nhìn Thịnh khóa nó lại. Có ai đó đã vào đây sau tôi, khi anh ta còn sống.",
      "Trước mặt mọi người, câu chuyện của tôi phải là: \"21:30 tôi lên phòng đọc sách, không ra khỏi phòng cho đến khi mất điện, 22:54 thì xuống phòng khách. Tối nay tôi không hề vào thư phòng.\" Vì tôi biết: tôi là người cuối cùng ở cùng Thịnh trước khi mất điện, tôi có lý do lớn nhất trên đời để muốn anh ta im miệng, và nếu có ai nhìn thấy tôi qua cửa sổ, tôi sẽ là người đầu tiên bị treo cổ. Phong bì xanh vẫn nằm trong két. Tôi không giết Thịnh. Đêm nay tôi phải tìm ra ai đã làm, mà không để cái phong bì xanh bị mở ra trước mặt thằng Quân."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Thịnh (+3 điểm).",
      "Chuyện năm 1986 không bị lộ. Phong bì xanh vẫn nằm trong két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV4",
     "name": "Tô Ngọc Diệp",
     "short": "Cô Diệp",
     "age": 28,
     "gender": "nữ",
     "role": "Thư ký riêng, mới làm 8 tháng",
     "look": "Sơ mi xanh, khoác áo len cardigan",
     "room": "Phòng Diệp",
     "color": "#4f7fa8",
     "story": [
      "Ở biệt thự Hoa Sứ, ai cũng gọi tôi là cô Diệp, thư ký Tô Ngọc Diệp, hai mươi tám tuổi, gõ máy chữ nhanh và ít nói. Không ai biết tên thật của tôi là Nguyễn Ngọc Diệp. Tôi lấy họ mẹ để không ai trong đồn điền này nhớ ra cái tên Nguyễn Văn Bảy.",
      "Ba tôi là công nhân phun thuốc ở đồn điền Thịnh Phát. Năm 1989, khi tôi hai mươi mốt tuổi, ba đi làm về sau một ca phun thuốc, nôn thốc nôn tháo, rồi co giật trên chiếc chõng tre. Mấy chú cùng tổ cũng ngã bệnh. Ba mất sau hai ngày. Giấy chứng tử ghi \"sốt rét\", chữ ký bác sĩ nguệch ngoạc đến mức tôi không đọc ra tên ai. Nhà tôi nhận hai cây vàng \"tiền phúng\" kèm lời dặn đừng nói lung tung. Mẹ tôi cầm hai cây vàng đó mà khóc, vì nhà nghèo quá nên không dám trả lại.",
      "Bảy năm sau, tôi học đánh máy, đổi họ, xin vào làm thư ký cho chính người đàn ông đã mua sự im lặng của nhà tôi. Tám tháng nay ngày nào tôi cũng gõ thư cho ông ta, pha trà cho ông ta, và chờ. Tôi tin hồ sơ về những công nhân ngã bệnh năm 1989 nằm trong két sắt thư phòng. Đó là thứ duy nhất có thể trả lại cho ba tôi một cái chết có tên thật. Tôi phải giấu mình là ai. Một đứa con gái đổi họ để lẻn vào nhà kẻ thù, đêm nay lại là người đầu tiên thấy xác ông ta: người ta chỉ cần biết đến đó là đã đủ kết tội tôi, không cần nghe thêm chữ nào.",
      "Kỳ lạ là ông Thịnh đối xử với tôi tốt đến lạ. Bà Lan vì thế mà nhìn tôi như nhìn kẻ thù. Cậu Quân từng tán tỉnh, tôi né đi. Chỉ có chú Tư quản gia là hiền lành, hay phần cơm cho tôi. Còn bác sĩ Hiền thì tôi chỉ biết là bác sĩ của gia đình.",
      "Tối nay trời lạnh, tôi khoác chiếc áo len cardigan màu kem mẹ đan cho, cúc sừng hai lỗ, mặc suốt bữa tối. 21:10, ông Thịnh gọi tôi vào thư phòng đọc cho tôi đánh máy tờ \"Việc sáng 25/12\". Có một dòng tôi nhớ nguyên: \"10:00 — Nói với Quân chuyện mẹ nó năm 1986. Bác sĩ Hiền phải có mặt.\" Tôi không hiểu chuyện 1986 là gì. Khi ông mở két cất bản chính, tôi thấy bên trong có ba phong bì: xanh, vàng và nâu. Phong bì nâu ghi \"Cầu Đất 1989\". Tim tôi đập mạnh đến mức tôi sợ ông nghe thấy. Tôi kịp nhìn ông xoay mã: 1, 9, 8, còn số cuối bị tay ông che mất. 21:40 ông cho tôi về.",
      "Tôi ngồi trong phòng mình ở cánh tây, nghe cậu Quân cãi nhau với cha từ 21:45 đến 21:55, nghe chuông 10 giờ. 22:33 tôi sang cánh đông xem ông Thịnh đã đi ngủ chưa, vì tôi định nửa đêm thử mã két. Từ 22:35 đến 22:37 tôi đứng nín thở ngoài cửa thư phòng. Tôi nghe giọng ông Thịnh, mệt mỏi: \"...Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\" Rồi một giọng đàn ông khác, trầm và nhỏ, tôi chỉ nghe được \"...anh Thịnh... xin anh...\". Sợ bị bắt gặp, tôi rời đi. Nói ra điều này thì tôi phải thú nhận mình đứng nghe trộm, và người ta sẽ hỏi tại sao.",
      "22:38 tôi đi thẳng qua phòng ăn vào bếp, không gặp ai trên đường. Chú Tư đang ngồi cạnh bếp lò, ấm nước đang sôi, người chú phảng phất mùi rượu. Tôi xin nước nóng rồi ngồi lại nói chuyện cho tay bớt run. 22:45 cậu Quân vào từ cửa sau, ướt sũng, giày dính bùn, xin chú Tư đừng nói với ai. 22:47 tôi về phòng. 22:50 mất điện. 22:55 có tiếng đồ vỡ.",
      "23:00 tôi cầm đèn pin nhỏ xuống phòng khách, chuông đồng hồ thư phòng điểm 11 giờ vọng tới. Mọi người đều ở đó. Chú Tư kể vừa đánh vỡ bình trước cửa thư phòng mà gõ cửa không ai thưa, bà Lan bảo ông chủ ngủ rồi. Ông ngủ say. Cả nhà đang ở đây. Két sắt chỉ cách tôi một hành lang. Bảy năm, tôi chưa từng có lúc nào như thế này.",
      "23:10 tôi hỏi chú Tư nến để đâu. Chú bảo trong tủ chăn khăn ở đầu cầu thang phụ tầng hai. Cầu thang phụ bắt đầu ngay cạnh cửa thư phòng. Tôi soi đèn pin qua đám mảnh bình vỡ, đẩy cửa. Phòng tối om, ông Thịnh ngủ gục trong ghế bành, cốc trà gừng đã cạn. Tôi quỳ trước két, thử từng số cuối: 1980, 1981... Đến 1986 thì cánh két bật mở. Phong bì nâu \"Cầu Đất 1989\" nằm đó. Tôi vừa cầm lên thì sau lưng có tiếng ghế kêu.",
      "Ông Thịnh đã tỉnh, giọng khàn đặc vì thuốc: \"Diệp... con gái ông Bảy, phải không? Tôi biết từ ngày cô bước vào nhà này.\" Tôi lùi lại, phong bì rơi khỏi tay xuống sàn trước két. Ông lảo đảo bước tới, nói \"Để tôi...\" rồi cúi xuống nhặt nó lên. Tôi không nghe thấy gì nữa ngoài tiếng tim mình. Tôi chỉ nghĩ ông sẽ cất nó vào két, khóa lại, và sáng mai đuổi tôi đi, hoặc tệ hơn. Chiếc chặn giấy hình con nghê nằm trên bàn, ngay tầm tay. Khoảng 23:15, tôi đánh vào sau đầu ông, phía bên phải. Ông ngã xuống, bàn tay quờ trúng vạt áo len của tôi, giật đứt một chiếc cúc, rồi buông ra.",
      "Tôi đứng trong bóng tối, đèn pin rọi xuống sàn. Chiếc đồng hồ quả lắc vẫn tích tắc, kim chỉ 23:15. Tôi đã gõ máy cho ông Thịnh tám tháng, tôi biết thói quen của căn nhà này: một chiếc đồng hồ đang chạy thì chẳng ai để ý, nhưng một chiếc đồng hồ bị dừng thì ai cũng sẽ nghĩ có kẻ dừng nó để dựng giờ giả. Và lúc 23:15, chỉ có bà Lan và bác sĩ Hiền ngồi cạnh nhau trước mặt cả nhà. Tôi lấy một tờ nháp đánh máy trong sọt rác, gấp nhỏ, chèn cho quả lắc đứng yên. Tôi không vặn kim. Tôi để nó nói thật, vì tôi biết sẽ không ai tin nó. Tôi lau chặn giấy bằng vạt áo len rồi ném xuống gầm bàn, nhặt phong bì nâu nhét vào cạp váy.",
      "Tôi lên cầu thang phụ, tay còn dính máu, có lẽ đã quệt lên tay vịn. Ở tủ chăn khăn đầu cầu thang, tôi cởi chiếc áo len mẹ đan, vạt áo loang máu, thiếu một cúc, cuộn tròn nhét xuống đáy dưới chồng khăn trải giường. Tôi lau tay vào một chiếc khăn, lấy hai cây nến, rồi đi cầu thang chính xuống. 23:20 tôi về phòng khách với hai cây nến, chỉ còn chiếc sơ mi xanh. Không ai hỏi, hoặc có hỏi mà tôi không nhớ. 23:28 tôi nói sẽ mang nến cho ông chủ. Tôi phải là người đầu tiên bước vào, để mọi vết tay, vết chân của tôi trong thư phòng đều có lý do. Tôi đặt tay lên cổ ông, rồi hét lên.",
      "Khi mọi người lật thi thể, tôi thấy chiếc cúc áo của mình rơi ra dưới ngực ông. Tôi đã không nghĩ đến nó. Rồi bản nháp di chúc được đọc lên: một phần ba vàng và tiền cho con gái Nguyễn Văn Bảy, để chuộc lỗi. Ông đã định đưa phong bì nâu cho tôi. Ông cúi xuống nhặt nó để trao cho tôi.",
      "Trước mặt mọi người, câu chuyện của tôi phải là: \"22:47 tôi về phòng, 23:00 xuống phòng khách. 23:10 đến 23:20 tôi lên tủ khăn lấy nến, cởi áo len trên phòng vì nóng. 23:28 mang nến cho ông chủ thì thấy ông đã chết.\" Tôi phải để mọi người tin rằng chiếc đồng hồ nói dối, như mọi chiếc đồng hồ bị dừng khác. Nhưng tôi biết còn những kẽ hở: chiếc cúc dưới ngực ông, chiếc áo dưới đáy tủ khăn, vệt máu trên tay vịn và trên cây nến tôi cầm, phong bì nâu tôi giấu trong phòng, con số 6 tôi vừa viết vào sổ tay, và chuông 11 giờ mà cả nhà đều nghe. Tôi đã giết người đàn ông đã giết ba tôi. Đêm nay không ai được biết, trước khi tôi kịp mang phong bì nâu ra khỏi căn nhà này."
     ],
     "missionsText": [
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
      "Khi bỏ phiếu, đa số mọi người tin rằng ông Thịnh chết trước 23:00, tức là chiếc đồng hồ nói dối (+2 điểm).",
      "Cuối ván, phong bì nâu đang nằm trong tay tôi. Tôi đã giấu nó trong phòng mình, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy và giữ lấy (+1 điểm)."
     ],
     "culprit": true
    },
    {
     "id": "NV5",
     "name": "Mai Văn Tư",
     "short": "Chú Tư",
     "age": 58,
     "gender": "nam",
     "role": "Quản gia, làm cho nhà họ Lương 32 năm",
     "look": "Áo đen quản gia",
     "room": "Phòng Tư",
     "color": "#6f7a68",
     "story": [
      "Tôi là Mai Văn Tư, năm mươi tám tuổi, quản gia nhà họ Lương. Tôi vào làm ở đây từ năm hai mươi sáu tuổi, tính đến nay đã ba mươi hai năm. Tôi thuộc từng tiếng kẹt của cánh cửa, từng bậc thang kêu cót két, từng tiếng chuông của chiếc đồng hồ quả lắc trong thư phòng. Tối nào đúng 18 giờ tôi cũng lên dây nó và chỉnh giờ theo đài, rồi ghi vào sổ công việc. Hai chục năm nay nó chưa sai một phút.",
      "Cậu Quân do tay tôi bế từ lúc còn đỏ hỏn. Bà Ngân mất rồi, ông chủ bận bịu, nên cậu lớn lên bên cạnh tôi nhiều hơn bên cha. Cậu hư thì tôi biết, nhưng với tôi cậu vẫn là thằng bé hay trốn ra vườn trà. Ông chủ nghiêm khắc, nhưng ông từng cưu mang tôi lúc khó, cái ơn ấy tôi chưa bao giờ quên. Bà Lan thì tôi không ưa, người đàn bà bước vào nhà khi mộ bà Ngân cỏ còn chưa xanh. Bác sĩ Hiền thì tôi quen mấy chục năm. Cô Diệp hiền lành, dễ mến, tôi hay để phần cơm cho cô.",
      "Vợ tôi mất sớm, con trai tôi mất vì tai nạn, để lại thằng Bin. Năm 1994 thằng Bin bị bệnh tim, bác sĩ nói phải mổ ở Sài Gòn, không mổ thì không qua nổi năm. Tôi không có tiền. Tôi cũng không dám hỏi ông chủ, vì cả đời ông chưa cho ai vay một đồng. Thế là tôi làm cái việc cả đời tôi chưa từng nghĩ mình sẽ làm. Tôi lén đem bán chiếc bình men lam Chu Đậu thế kỷ 15 trong tủ kính hành lang cho một tay buôn đồ cổ, được mười tám cây vàng, rồi đặt vào đó một chiếc bình giả làm ở Bát Tràng. Thằng Bin được mổ, giờ nó chạy nhảy khỏe mạnh. Hai năm không ai hay biết. Đêm nào tôi cũng đi ngang cái tủ kính đó và cúi mặt xuống.",
      "Nếu chuyện này lộ ra, tôi thành thằng ăn cắp già trước mặt cậu Quân. Tôi sẽ đi tù, thằng Bin không còn ai nuôi. Chưa kể, đêm nay ông chủ chết, mà tôi lại là người đập vỡ cái bình ngay trước cửa thư phòng. Người ta sẽ chẳng cần hỏi thêm gì.",
      "Tối nay trong bữa ăn, ông chủ nói trước mặt mọi người: \"Tư, trước 11 giờ đêm nay mang cái bình Chu Đậu vào thư phòng, mai luật sư xem để định giá.\" Tôi cầm muôi canh mà tay run. Một người biết xem đồ cổ chỉ cần lật đáy bình là biết. 21:00 tôi mang ấm trà vào thư phòng, ông dặn lại lần nữa: \"Trước 11 giờ mang cái bình vào đây.\" Tôi quyết định rồi: cái bình sẽ \"vô tình\" vỡ.",
      "Tôi rửa bát đến 21:50 thì bà Lan xuống bếp tự pha trà gừng, không cho tôi đụng tay vào. Tôi thấy bà lấy từ túi áo ra một gói giấy nhỏ, quay lưng về phía tôi. Từ 22:00 đến 22:30 tôi ngồi trong phòng riêng sau bếp, uống mấy chén rượu cho có gan. 22:00 nghe chuông đồng hồ. 22:20 nghe cửa sau bếp kẹt mở, có ai đó ra ngoài. 22:30 tôi ra bếp đun nước. 22:38 cô Diệp vào xin nước nóng rồi ngồi lại nói chuyện, cô có vẻ bồn chồn lắm. 22:45 cậu Quân vào cửa sau, ướt như chuột lột, giày đầy bùn, xin tôi đừng nói với ai. Tôi gật đầu, như mọi lần. 22:47 cô Diệp về phòng, cậu Quân lên lầu, tôi ngồi lại một mình.",
      "22:50 mất điện. Tôi nghĩ trời giúp mình. 22:52 tôi thắp nến, lên hành lang đông, lấy cái bình trong tủ kính. 22:55, trước cửa thư phòng, tôi buông tay cho nó rơi xuống sàn đá. Tiếng vỡ vang cả nhà. Tôi gõ cửa: \"Ông ơi, con lỡ tay làm vỡ bình.\" Không ai trả lời. Khe cửa tối om, không một tia sáng. Tôi nghĩ ông đã ngủ nên không dám mở cửa. Giờ nghĩ lại, giá lúc ấy tôi mở cửa ra...",
      "22:58 tôi về phòng khách. Bác sĩ Hiền ngồi đó với cây đèn pin, rồi bà Lan cầm nến xuống. Bà Lan bảo đừng làm phiền ông chủ. 23:00 cậu Quân và cô Diệp xuống, đúng lúc chuông đồng hồ thư phòng điểm mười một tiếng, đều như mọi đêm. Tôi còn nghĩ: ông chủ ngủ say thật, chuông to thế mà không thấy ông ra. 23:10 cô Diệp hỏi nến để đâu, tôi bảo trong tủ chăn khăn đầu cầu thang phụ tầng hai. Từ 23:05 đến 23:25 tôi ra nhà kho sau bếp tìm đèn bão, một mình, lục mãi mới thấy. 23:25 tôi quay lại phòng khách, năm phút sau thì nghe cô Diệp hét.",
      "Tôi không giết ông chủ. Tôi là kẻ trộm, nhưng không phải kẻ giết người. Đêm nay tôi phải giữ kín chuyện cái bình, và bằng mọi giá không để ai đổ tội cho cậu Quân."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ông chủ (+3 điểm).",
      "Giấu chuyện tôi lén bán chiếc bình men lam Chu Đậu của ông chủ để lấy tiền mổ tim cho thằng cháu. Tờ biên nhận bán bình và giấy ra viện của cháu đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +2 điểm.",
      "Bảo vệ cậu Quân: cuối ván, cậu ấy không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    }
   ],
   "cards": {
    "scene": [
     {
      "id": "V1-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thi thể",
      "text": "Ông Thịnh nằm sấp trước két sắt mở hé, đầu hướng vào két. Vết thương sâu ở sau đầu, lệch về bên phải. Không có dấu vật lộn. Dưới gầm bàn có chiếc chặn giấy bằng đồng hình con nghê, nặng chừng 1,5 kg, đáy dính máu, có vẻ đã bị lau qua. Két sắt mở hé, bên trong còn một phong bì xanh và một phong bì vàng; ngăn trên có một vệt sạch bụi hình chữ nhật cỡ một phong bì, như vừa có thứ bị lấy đi.",
      "kind": "Then chốt",
      "gm": "Bị đánh từ phía sau, vết bên phải: người ra tay thuận tay phải. Thứ bị lấy khỏi két là phong bì nâu (Cầu Đất 1989)."
     },
     {
      "id": "V1-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đồng hồ quả lắc",
      "text": "Kim chỉ 23:15. Quả lắc đứng yên; giữa quả lắc và thành hộp có chèn một mẩu giấy gấp nhỏ. Mặt kính nguyên, đồng hồ không đổ.",
      "kind": "Then chốt",
      "gm": "Quả lắc bị chèn giấy, nhưng LẦN NÀY kim không bị vặn: cả nhà nghe chuông 23:00 nên đồng hồ còn chạy sau 23:00. 23:15 là giờ thật."
     },
     {
      "id": "V1-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đèn dầu",
      "text": "Trên bàn có đèn dầu đầy dầu, bấc trắng chưa từng cháy. Hộp diêm bên cạnh còn nguyên, chưa que nào bị quẹt. Lò sưởi đã tắt, tro nguội.",
      "kind": "Then chốt",
      "gm": "Ông Thịnh ngủ gục trong ghế vì thuốc của Lan nên không thắp đèn khi mất điện. Không chứng minh được ông chết trước 22:50."
     }
    ],
    "r1": [
     {
      "id": "V1-04",
      "star": false,
      "loc": "Thư phòng",
      "title": "Cốc trà gừng",
      "text": "Cốc trà gừng mật ong đã cạn. Đáy cốc còn một lớp cặn bột trắng, mùi đắng của thuốc.",
      "kind": "Nhiễu",
      "gm": "Ông Thịnh uống hết trà có thuốc ngủ nên ngủ say qua lúc mất điện và tiếng bình vỡ."
     },
     {
      "id": "V1-06",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản đánh máy",
      "text": "Tờ \"VIỆC SÁNG 25/12\": 9:00 Luật sư Phạm, ký di chúc mới, đưa luật sư phong bì vàng. 10:00 Nói với Quân chuyện mẹ nó năm 1986, bác sĩ Hiền phải có mặt. 11:00 Tư: chuyện cái bình. 14:00 Gọi Cầu Đất hỏi lô đất 20 ha, ai đã đến xem? Phong bì nâu: gửi luật sư mang về Sài Gòn.",
      "kind": "Động cơ",
      "gm": "Cho cả năm người một động cơ."
     },
     {
      "id": "V1-08",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Mảnh bình vỡ",
      "text": "Mảnh gốm men lam vương đầy sàn trước cửa thư phòng, có vài giọt sáp nến. Một mảnh đáy in mực xanh: \"Bát Tràng 1993\".",
      "kind": "Động cơ",
      "gm": "Bình Chu Đậu thế kỷ 15 là đồ giả. Trỏ về Tư."
     },
     {
      "id": "V1-09",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Cầu thang phụ",
      "text": "Trên tay vịn cầu thang phụ (nối hành lang đông với tầng 2), ngang tầm tay có một vệt nâu đỏ nhỏ đã khô.",
      "kind": "Then chốt",
      "gm": "Hung thủ rời hiện trường lên tầng 2 bằng cầu thang phụ. Đầu cầu thang là tủ chăn khăn, nơi có nến dự trữ."
     },
     {
      "id": "V1-10",
      "star": false,
      "loc": "Vườn",
      "title": "Dấu giày",
      "text": "Dưới cửa sổ thư phòng có dấu giày nam cỡ lớn in trên bùn đỏ, mũi giày quay vào cửa sổ, rồi đi tiếp về phía cửa sau bếp. Cửa sổ vẫn cài chốt từ bên trong, rèm hở một khe, bậu cửa khô ráo: người này chỉ đứng ngoài nhìn vào.",
      "kind": "Nhiễu",
      "gm": "Của Quân, lúc nhìn trộm qua khe rèm. Cửa cài trong nên không ai vào thư phòng từ vườn."
     },
     {
      "id": "V1-11",
      "star": false,
      "loc": "Vườn",
      "title": "Cổng sau",
      "text": "Ở cổng sau có một đầu lọc thuốc lá Jet còn mới, đúng loại Quân hút cả tối ở phòng khách, và vết bánh xe máy lạ trên đất ướt, như vừa có người đi xe máy tới rồi quay về.",
      "kind": "Nhiễu",
      "gm": "Quân ra cổng sau gặp người đòi nợ (Hai Sẹo). Nối với giấy nợ ở phòng Quân."
     },
     {
      "id": "V1-13",
      "star": false,
      "loc": "Bếp",
      "title": "Sổ công việc của chú Tư",
      "text": "\"24/12. 18:00 lên dây, chỉnh giờ đồng hồ thư phòng theo đài, đúng giờ. Đồng hồ đánh chuông mỗi giờ, một tiếng mỗi nửa giờ.\"",
      "kind": "Then chốt",
      "gm": "Đồng hồ chạy đúng. Cả nhà nghe chuông 23:00 (lời Quân, Lan, Hiền, Tư): đồng hồ còn chạy sau 23:00."
     },
     {
      "id": "V1-14",
      "star": false,
      "loc": "Phòng khách",
      "title": "Gói giấy cạnh lò sưởi",
      "text": "Trong sọt rác cạnh lò sưởi phòng khách có một gói giấy nhỏ vo tròn, còn dính bột trắng. Giấy in tên một nhà thuốc ở Đà Lạt và dòng \"Đơn của bà Hà Thu Lan\".",
      "kind": "Nhiễu",
      "gm": "Lan bỏ thuốc ngủ vào trà gừng lúc 22:00 khi đi ngang phòng khách. Thuốc làm ông Thịnh buồn ngủ, không phải thứ giết ông."
     },
     {
      "id": "V1-15",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Tủ kính",
      "kind": "Động cơ",
      "text": "Tủ kính ở hành lang đông còn một chỗ trống trên đế gỗ, tấm nhãn đồng ghi \"Bình men lam Chu Đậu, thế kỷ 15\". Chốt tủ có vết cạy cũ đã được đánh xi che lại. Lớp bụi dưới đế bình mỏng hơn hẳn các ngăn khác, như chiếc bình từng bị nhấc ra rồi đặt cái khác vào.",
      "gm": "Bình thật đã bị đánh tráo từ lâu. Cùng mảnh \"Bát Tràng 1993\" chỉ về bí mật của Tư."
     },
     {
      "id": "V1-16",
      "star": false,
      "loc": "Bếp",
      "title": "Hai chiếc chén",
      "kind": "Hỗ trợ",
      "text": "Trên bàn bếp có ấm nước gần cạn và hai chiếc chén: một chén nước gừng còn vết son môi nhạt, một chén rượu thuốc. Hai chiếc ghế kéo sát nhau cạnh bếp lò. Cây nến trên bàn cháy dở, sáp chảy thành vệt dài.",
      "gm": "Diệp và Tư ngồi cùng nhau trong bếp từ 22:38 đến 22:47, làm chứng cho nhau đúng lúc án mạng xảy ra."
     }
    ],
    "twist": [
     {
      "id": "T-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Lật thi thể",
      "text": "Khi lật thi thể để đặt lên sofa, mọi người thấy dưới ngực ông Thịnh một chiếc cúc áo bằng sừng màu nâu nhạt, loại 2 lỗ, còn dính vài sợi len màu kem. Tay phải ông nắm chặt.",
      "kind": "Then chốt",
      "gm": "Cúc áo len cardigan kem cỡ nhỏ của Diệp (áo mẹ đan). Người chơi cũ sẽ nghĩ ngay đến Hiền, nhưng áo Hiền còn đủ cúc."
     },
     {
      "id": "T-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thư bệnh viện",
      "text": "Trong túi áo gi-lê của ông Thịnh: thư của Bệnh viện Chợ Rẫy, ngày 2/12/1996: \"Ung thư gan giai đoạn cuối, tiên lượng 3 đến 6 tháng.\"",
      "kind": "Động cơ",
      "gm": "Giải thích vì sao ông muốn nói hết sự thật. Hiền không phải người khám cho ông."
     },
     {
      "id": "T-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản nháp di chúc mới",
      "text": "Trong ngăn kéo bàn: \"Quân thừa kế đồn điền, với điều kiện không bán đất trong 10 năm. Lan: căn nhà ở Sài Gòn, không gì thêm. Một phần ba vàng và tiền: cho con gái của Nguyễn Văn Bảy, công nhân đồn điền mất năm 1989, để chuộc lỗi. Tư: 5 cây vàng cho thằng Bin chữa bệnh.\"",
      "kind": "Động cơ",
      "gm": "Bất ngờ cho Diệp: ông Thịnh đã định chuộc lỗi với cô. Lan mất gần hết."
     }
    ],
    "r2": [
     {
      "id": "V2-01",
      "star": true,
      "loc": "Thư phòng",
      "title": "Sổ tay da",
      "text": "Rơi khuất dưới gầm bàn. Trang cuối, nét bút máy: \"24/12. 22h30 — D. Phải nói cho xong, trước khi Quân nghe từ người khác.\"",
      "kind": "Then chốt",
      "gm": "D là \"Doctor\". Hiền ở thư phòng 22:30 đến 22:48 nhưng ông Thịnh còn sống sau 23:00. Mồi nghi Hiền, cũng có thể làm người chơi nghi Diệp."
     },
     {
      "id": "V2-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Mẩu giấy chèn quả lắc",
      "text": "Mở ra là một tờ nháp đánh máy bị vò, cùng nội dung tờ \"Việc sáng 25/12\" nhưng gõ sai vài chữ. Sọt rác thư phòng còn mấy tờ giống hệt.",
      "kind": "Nhiễu",
      "gm": "Giấy nháp do Diệp đánh máy. Thẻ này trỏ đúng về Diệp, nhưng ai cũng lấy được từ sọt rác."
     },
     {
      "id": "V2-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì vàng",
      "text": "Báo cáo thám tử: bà Lan thường xuyên gặp anh Khoa, nhạc công ở Sài Gòn; ba năm qua chuyển cho anh ta khoảng 40 cây vàng.",
      "kind": "Động cơ",
      "gm": "Bí mật của Lan."
     },
     {
      "id": "V2-04",
      "star": false,
      "loc": "Phòng Diệp",
      "title": "Phong bì nâu",
      "text": "Nhét dưới nệm giường: phong bì nâu ghi \"Cầu Đất 1989\", mép phong bì có vệt nâu đỏ. Bên trong là danh sách 7 công nhân ngộ độc sau đợt phun thuốc tháng 8/1989, một người chết: Nguyễn Văn Bảy. Kèm bản sao giấy chứng tử ghi \"sốt rét\", chữ ký: BS Đỗ Văn Hiền.",
      "kind": "Động cơ",
      "gm": "Phong bì bị lấy khỏi két lúc án mạng nằm trong phòng Diệp. Vệt máu trên mép."
     },
     {
      "id": "V2-05",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giày và áo khoác",
      "text": "Dưới gầm giường: đôi giày da cỡ 42 ướt sũng, đế bám bùn đỏ. Áo khoác dạ nâu treo trên ghế, ướt, đủ cúc (cúc sừng 4 lỗ). Đồng hồ đeo tay trên bàn, dây mòn theo kiểu đeo tay phải.",
      "kind": "Hỗ trợ",
      "gm": "Quân ra vườn. Cúc 4 lỗ khác cúc ở T-01. Đeo đồng hồ tay phải: thuận tay trái."
     },
     {
      "id": "V2-06",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giấy ủy quyền",
      "text": "Giấy ủy quyền bán 20 ha đất ở Cầu Đất ngày 10/12/1996, ký tên Lương Bá Thịnh, nét chữ ký nghiêng khác thường. Kèm mảnh giấy: \"Hai Sẹo: 60 cây. Hạn cuối Tết.\"",
      "kind": "Động cơ",
      "gm": "Bí mật của Quân."
     },
     {
      "id": "V2-07",
      "star": false,
      "loc": "Phòng Lan",
      "title": "Vỉ thuốc và thư",
      "text": "Vỉ Diazepam 5 mg, đơn của BS Đỗ Văn Hiền, vỉ mới mở hôm qua đã mất 3 viên. Thư viết dở: \"Anh Khoa yêu, sau Tết em sẽ rời khỏi ngôi nhà này. Chỉ cần lấy lại được cái phong bì...\"",
      "kind": "Động cơ",
      "gm": "1 viên đêm qua, 2 viên tối nay."
     },
     {
      "id": "V2-08",
      "star": false,
      "loc": "Phòng Hiền",
      "title": "Áo len và lá thư dở",
      "text": "Chiếc áo len cardigan màu kem cỡ lớn treo trên móc, đủ năm cúc sừng, khô ráo, không một vết bẩn. Trên bàn có lá thư viết dở, nét chữ run: \"Quân, chú có lỗi với mẹ con. Chú không mong con tha thứ...\". Lò sưởi nhỏ nguội lạnh, không có tro mới.",
      "kind": "Then chốt",
      "gm": "Hiền có tội với bà Ngân nhưng áo sạch, không đốt gì: không phải hung thủ."
     },
     {
      "id": "V2-09",
      "star": false,
      "loc": "Hành lang tầng 2",
      "title": "Tủ khăn đầu cầu thang",
      "text": "Tủ đựng chăn khăn ở đầu cầu thang phụ, cả tầng hai dùng chung. Hộp nến dự trữ thiếu hai cây; trên cây nến còn lại có dấu ngón tay màu nâu đỏ. Dưới đáy chồng khăn trải giường có một chiếc áo len cardigan màu kem cỡ nhỏ cuộn tròn: thiếu cúc thứ ba, cúc sừng 2 lỗ, vạt phải loang vết nâu sẫm. Một chiếc khăn mặt bị vò nhàu, dính vệt nâu.",
      "kind": "Hỗ trợ",
      "gm": "Áo len của Diệp, khớp chiếc cúc ở T-01. Người lấy nến lúc 23:10 đến 23:20 có máu trên tay: Diệp."
     },
     {
      "id": "V2-10",
      "star": false,
      "loc": "Phòng Diệp",
      "title": "Ảnh và giấy tờ",
      "text": "Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\", dấu hỏi bị gạch, bên cạnh viết vội số 6 bằng bút chì. Đôi găng tay vải để sẵn trên bàn, chưa dùng.",
      "kind": "Then chốt",
      "gm": "Diệp là con ông Bảy và đã mở được két (mã 1986). Không có áo len trong phòng dù cô nói cởi áo trên phòng."
     },
     {
      "id": "V2-11",
      "star": false,
      "loc": "Phòng Tư",
      "title": "Biên nhận",
      "text": "Biên nhận viết tay: \"Nhận bình men lam Chu Đậu, 18 cây vàng, 6/1994.\" Kèm giấy ra viện Bệnh viện Nhi Đồng 1 của bé Mai Văn Bin, mổ tim tháng 7/1994.",
      "kind": "Động cơ",
      "gm": "Bí mật của Tư."
     },
     {
      "id": "V2-12",
      "star": true,
      "loc": "Hành lang tầng 2",
      "title": "Vị trí các phòng",
      "text": "Cửa phòng bà Lan và phòng khách của bác sĩ Hiền đối diện nhau, cách đầu cầu thang phụ ba bước. Sàn gỗ thông cũ, bước lên là kêu cót két. Ngồi trong phòng bà Lan nghe rõ ai đi lại ngoài hành lang.",
      "kind": "Hỗ trợ",
      "gm": "Củng cố lời khai của Lan về tiếng bước chân Hiền lúc 22:25 và 22:50."
     },
     {
      "id": "V2-14",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì xanh",
      "kind": "Động cơ",
      "text": "Ghi \"1986\". Giấy tờ viết tay của ông Thịnh: đêm 14/3/1986 bác sĩ Hiền say rượu, tiêm cho bà Ngân liều thuốc gấp mười, rồi ký giấy chứng tử ghi nhồi máu cơ tim. Kèm vỏ ống thuốc cũ.",
      "gm": "Bí mật của Hiền. Động cơ mạnh nhưng phong bì vẫn còn trong két."
     }
    ]
   },
   "ballot": {
    "culprit": {
     "label": "Ai là hung thủ?",
     "answer": "NV4"
    },
    "time": {
     "label": "Ông Thịnh chết trước hay sau lúc chuông 23:00?",
     "options": [
      {
       "id": "before",
       "text": "Trước 23:00"
      },
      {
       "id": "after",
       "text": "Sau 23:00"
      }
     ],
     "answer": "after",
     "scoreText": "Đúng thời điểm (sau 23:00)"
    },
    "motive": {
     "label": "Động cơ của hung thủ là gì?",
     "options": [
      {
       "id": "m1986",
       "text": "Che giấu cái chết của bà Ngân năm 1986"
      },
      {
       "id": "money",
       "text": "Giành tài sản trước khi di chúc mới được lập"
      },
      {
       "id": "m1989",
       "text": "Giành lại hồ sơ, trả thù cho công nhân chết năm 1989"
      },
      {
       "id": "affair",
       "text": "Ngăn bí mật ngoại tình và tiền bạc bị lộ"
      }
     ],
     "answer": "m1989"
    }
   },
   "scoring": {
    "innocent": {
     "culprit": 3,
     "time": 1,
     "motive": 1
    },
    "missions": {
     "NV1": [
      {
       "type": "cardHidden",
       "card": "V2-06",
       "pts": 2,
       "text": "Giữ kín được giấy ủy quyền bán đất giả chữ ký"
      },
      {
       "type": "notTopVoted",
       "who": "NV1",
       "pts": 1,
       "text": "Quân không bị nhiều phiếu nhất"
      }
     ],
     "NV2": [
      {
       "type": "cardHidden",
       "card": "V2-03",
       "pts": 2,
       "text": "Giữ kín được báo cáo thám tử trong phong bì vàng"
      },
      {
       "type": "notTopVoted",
       "who": "NV2",
       "pts": 1,
       "text": "Bà Lan không bị nhiều phiếu nhất"
      }
     ],
     "NV3": [
      {
       "type": "cardHidden",
       "card": "V2-14",
       "pts": 2,
       "text": "Giữ kín được phong bì xanh chuyện năm 1986"
      },
      {
       "type": "notTopVoted",
       "who": "NV3",
       "pts": 1,
       "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"
      }
     ],
     "NV4": [
      {
       "type": "notTopVoted",
       "who": "NV4",
       "pts": 5,
       "text": "Cô Diệp không bị nhiều phiếu nhất"
      },
      {
       "type": "majority",
       "q": "time",
       "value": "before",
       "pts": 2,
       "text": "Đa số tin ông Thịnh chết trước 23:00"
      },
      {
       "type": "holdsCard",
       "card": "V2-04",
       "pts": 1,
       "text": "Cuối ván đang giữ phong bì nâu"
      }
     ],
     "NV5": [
      {
       "type": "cardHidden",
       "card": "V2-11",
       "pts": 2,
       "text": "Giữ kín được biên nhận bán bình"
      },
      {
       "type": "notTopVoted",
       "who": "NV1",
       "pts": 1,
       "text": "Cậu Quân không bị nhiều phiếu nhất"
      }
     ]
    }
   },
   "solution": {
    "summary": "Hung thủ là cô Tô Ngọc Diệp, tên thật Nguyễn Ngọc Diệp. Ông Thịnh chết đúng lúc 23:15. Diệp lấy cớ đi lấy nến để mở két lấy phong bì nâu, bị ông Thịnh tỉnh dậy bắt gặp và đánh chết ông. Cô chèn giấy cho đồng hồ dừng mà không vặn kim, để mọi người tưởng giờ 23:15 là giả.",
    "chain": [
     [
      "Đồng hồ dừng nhưng không nói dối",
      "Quả lắc bị chèn giấy (V1-02), nhưng cả nhà nghe chuông 23:00 (lời Quân, Lan, Hiền, Tư; V1-13). Đồng hồ còn chạy sau 23:00, kim không bị vặn. Người chơi cũ thấy giấy chèn là tin ngay giờ giả: đó là cái bẫy."
     ],
     [
      "Giờ chết 23:00 đến 23:28",
      "Hiền khám thấy người còn ấm, máu chưa đông. Cốc trà cạn (V1-04): ông ngủ say qua lúc mất điện, nên đèn chưa thắp (V1-03) không chứng minh ông chết trước 22:50."
     ],
     [
      "Ai vắng mặt lúc 23:15",
      "Lan và Hiền ngồi cạnh nhau trước mặt cả nhà. Quân ở nhà xe, Tư ở nhà kho, Diệp đi lấy nến từ 23:10 đến 23:20, và đường lên tủ khăn là cầu thang phụ ngay cạnh cửa thư phòng."
     ],
     [
      "Xác nhận Diệp",
      "Cúc áo trong tay nạn nhân (T-01) khớp chiếc áo len cỡ nhỏ thiếu cúc giấu dưới đáy tủ khăn (V2-09), không phải áo Hiền (V2-08). Dấu tay máu trên cây nến dự trữ và vệt máu tay vịn cầu thang phụ (V1-09). Diệp về 23:20 không còn mặc áo len (lời Quân, Lan, Hiền) nhưng phòng cô không có áo (V2-10). Phong bì nâu bị lấy khỏi két (V1-01) nằm dưới nệm phòng Diệp, mép dính máu (V2-04). Sổ tay có thêm số 6 của mã két."
     ],
     [
      "Động cơ",
      "Diệp là con ông Nguyễn Văn Bảy (V2-10), vào nhà để lấy hồ sơ 1989. Bi kịch: ông Thịnh biết cô là ai và đã định chuộc lỗi (T-03)."
     ]
    ],
    "epilogue": [
     {
      "who": "NV5",
      "say": "Chú Tư. Ba mươi hai năm trung thành, một lần trộm. Chú bán chiếc bình Chu Đậu để cứu đứa cháu bị bệnh tim, rồi đập vỡ chiếc bình giả lúc mười giờ năm mươi lăm. Nhưng trong bản di chúc mới, ông Thịnh để lại năm cây vàng, cho thằng Bin chữa bệnh. Ông chủ đã biết. Và đã tha thứ.",
      "audio": "epi-0",
      "mood": "calm"
     },
     {
      "who": "NV2",
      "say": "Bà Lan. Người tình ở Sài Gòn, bốn mươi cây vàng, và một gói thuốc ngủ trong cốc trà gừng. Bà chỉ muốn chồng ngủ say để lấy lại phong bì vàng. Nhưng khi bà gạt đi, anh Thịnh chắc ngủ rồi, đừng làm phiền, bà đã vô tình giữ cánh cửa thư phòng đóng lại cho kẻ giết người.",
      "audio": "epi-1",
      "mood": "calm"
     },
     {
      "who": "NV1",
      "say": "Quân. Nợ cờ bạc, một chữ ký giả, và một cuộc hẹn dưới mưa ở cổng sau. Anh đứng dưới cửa sổ thư phòng, và nhìn thấy cha mình lần cuối, vẫn còn sống, bên cạnh người bạn thân nhất của ông.",
      "audio": "HSVIP3-epi-2",
      "mood": "calm"
     },
     {
      "who": "NV3",
      "say": "Bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Đêm ấy ông quỳ xuống van xin người bạn sắp chết, rồi rời thư phòng khi Thịnh vẫn còn sống. Và lần này, giờ chết ông đọc lên, là giờ thật.",
      "audio": "HSVIP3-epi-3",
      "mood": "calm"
     },
     {
      "who": "NV4",
      "say": "Và cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Mười một giờ mười, cô nói đi lấy nến. Két sắt mở ở con số một chín tám sáu. Ông Thịnh tỉnh dậy, gọi đúng tên cha cô, rồi cúi xuống nhặt phong bì nâu, để trao cho cô. Cô đã không đợi ông nói hết câu. Chiếc đồng hồ dừng ở mười một giờ mười lăm, và lần này, nó không nói dối. Cô chỉ chèn giấy cho nó đứng yên, vì cô biết, người ta sẽ không bao giờ tin một chiếc đồng hồ đã dừng.",
      "mood": "slow",
      "audio": "HSVIP3-epi-4"
     }
    ],
    "debrief": [
     "Ai đã nghe chuông 11 giờ mà không nói ra?",
     "Lần trước chiếc cúc áo chỉ về ai? Lần này bạn có kiểm tra cỡ áo không?"
    ]
   }
  },
  "HSVIP4": {
   "title": "Đêm cuối ở biệt thự Hoa Sứ · Hồ sơ mở lại",
   "narration": {
    "intro": [
     {
      "sfx": "clockStrike",
      "say": "Có người trong các người đã từng ngồi bên lò sưởi này. Đã từng nghe chiếc đồng hồ dừng ở mười một giờ mười lăm.",
      "audio": "vip-intro-a",
      "mood": "whisper"
     },
     {
      "say": "Các người tưởng mình đã biết chuyện gì xảy ra đêm ấy. Hồ sơ này được mở lại. Đừng tin vào trí nhớ của mình.",
      "audio": "vip-intro-b",
      "mood": "slow"
     },
     {
      "pause": 1.0
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "pause": 1.2
     },
     {
      "say": "Đà Lạt. Đêm Giáng sinh, hai mươi bốn tháng mười hai, năm một nghìn chín trăm chín mươi sáu.",
      "audio": "intro-1",
      "mood": "slow"
     },
     {
      "say": "Bảy giờ tối, năm người ngồi vào bàn ăn cùng ông Lương Bá Thịnh, chủ đồn điền trà Thịnh Phát, trong biệt thự Hoa Sứ.",
      "audio": "intro-2"
     },
     {
      "sfx": "glass",
      "say": "Giữa bữa, ông gõ ly, và nói ba điều.",
      "audio": "intro-3"
     },
     {
      "voice": "old",
      "say": "Chín giờ sáng mai, luật sư Phạm từ Sài Gòn lên. Tôi sẽ lập di chúc mới.",
      "audio": "intro-4",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Trong nhà này, có người đã phản bội tôi. Có những chuyện từ mười năm trước. Quân, con cũng phải được biết. Sáng mai, mọi chuyện sẽ được nói ra.",
      "audio": "intro-5",
      "mood": "old"
     },
     {
      "voice": "old",
      "say": "Tư. Trước mười một giờ đêm nay, mang cái bình Chu Đậu ở tủ kính hành lang vào thư phòng.",
      "audio": "intro-6",
      "mood": "old"
     },
     {
      "say": "Bữa ăn kết thúc trong im lặng. Ông Thịnh vào thư phòng, như mọi tối.",
      "audio": "intro-7",
      "mood": "slow"
     },
     {
      "sfx": "rainUp",
      "say": "Mười giờ mười lăm, mưa trái mùa đổ xuống. Gió rít qua rặng thông.",
      "audio": "intro-8"
     },
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Mười giờ năm mươi, một cây thông đổ đè đường dây.",
      "audio": "intro-9",
      "mood": "tense"
     },
     {
      "sfx": "powerDown",
      "vfx": "blackout",
      "say": "Cả biệt thự chìm vào bóng tối. Điện thoại bàn câm lặng.",
      "audio": "intro-10",
      "mood": "slow"
     },
     {
      "sfx": "shatter",
      "say": "Mười giờ năm mươi lăm, dưới nhà vang lên một tiếng đồ vỡ.",
      "audio": "intro-11",
      "mood": "tense"
     },
     {
      "pause": 1.5
     },
     {
      "sfx": "scream",
      "vfx": "flash",
      "say": "Mười một giờ ba mươi. Cô Diệp hét lên.",
      "audio": "intro-13",
      "mood": "shock"
     },
     {
      "say": "Ông Thịnh nằm sấp trên sàn thư phòng, trước chiếc két sắt mở hé.",
      "audio": "intro-14",
      "mood": "slow"
     },
     {
      "sfx": "chime1",
      "say": "Chiếc đồng hồ quả lắc trong thư phòng dừng ở mười một giờ mười lăm. Bác sĩ Hiền khám dưới ánh nến, và nói: ông chết khoảng mười lăm đến hai mươi phút trước. Người còn ấm.",
      "audio": "intro-15",
      "mood": "slow"
     },
     {
      "say": "Cây đổ chắn đèo. Công an chỉ lên được khi trời sáng. Trước bình minh, các người phải tìm ra ai đã ra tay.",
      "audio": "intro-16",
      "mood": "slow"
     },
     {
      "pause": 0.8
     },
     {
      "say": "Và kẻ đó... đang ngồi cùng các người.",
      "audio": "intro-18",
      "mood": "whisper"
     }
    ],
    "read": [
     {
      "sfx": "clockStrike",
      "say": "Mỗi người hãy tìm một góc khuất, mở kịch bản của mình ra. Đọc một mình. Không ai được nói chuyện.",
      "audio": "read-0",
      "mood": "slow"
     },
     {
      "say": "Hãy nhớ: bạn được phép nói dối. Nhưng không bao giờ được bịa nội dung một manh mối đã công khai.",
      "audio": "read-1",
      "mood": "whisper"
     }
    ],
    "intros": [
     {
      "sfx": "fireCrackle",
      "say": "Mọi người tụ lại bên lò sưởi. Ngọn nến chập chờn. Lần lượt từng người, hãy nói mình là ai, và từ tám giờ rưỡi tới mười một giờ rưỡi, mình đã ở đâu.",
      "audio": "intros-0"
     }
    ],
    "search1": [
     {
      "sfx": "thunder",
      "vfx": "lightning",
      "say": "Theo lời bác sĩ Hiền, ông Thịnh chết lúc mười một giờ mười lăm.",
      "audio": "search1-0",
      "mood": "slow"
     },
     {
      "say": "Công an sẽ tới khi trời sáng. Trước đó, các người có thể khám xét căn nhà. Ba điều đầu tiên, ai bước vào thư phòng cũng thấy.",
      "audio": "search1-1"
     },
     {
      "sfx": "paper",
      "say": "Thi thể. Chiếc đồng hồ quả lắc. Và ngọn đèn dầu trên bàn. Thẻ hiện trường đã được mở cho cả bàn.",
      "audio": "search1-2"
     },
     {
      "say": "Mỗi người được lục soát hai lần, ở thư phòng, hành lang đông, ngoài vườn, phòng khách hoặc nhà bếp.",
      "audio": "search1-3"
     }
    ],
    "talk1": [
     {
      "sfx": "clockStrike",
      "say": "Hết giờ khám xét. Hãy ngồi lại với nhau. Ai đang nói thật, ai đang che giấu điều gì?",
      "audio": "talk1-0",
      "mood": "tense"
     }
    ],
    "search2": [
     {
      "sfx": "wind",
      "say": "Gần một giờ sáng. Mọi người quyết định lật thi thể, để đặt ông lên sofa cho tử tế.",
      "audio": "search2-0",
      "mood": "slow"
     },
     {
      "sfx": "sting",
      "vfx": "flash",
      "say": "Và khi đó, dưới ngực ông Thịnh, có một thứ rơi ra.",
      "audio": "search2-1",
      "mood": "whisper"
     },
     {
      "sfx": "paper",
      "say": "Ba thẻ mới đã được mở cho cả bàn: thứ dưới ngực nạn nhân, lá thư trong túi áo, và bản nháp di chúc trong ngăn kéo.",
      "audio": "search2-2"
     },
     {
      "sfx": "doorCreak",
      "say": "Các phòng riêng trên tầng hai giờ đã mở. Mỗi người hai lượt. Không ai được lục phòng của chính mình.",
      "audio": "search2-3"
     }
    ],
    "talk2": [
     {
      "sfx": "clockStrike",
      "say": "Trời sắp sáng. Đây là lần thảo luận cuối cùng. Khi còn năm phút, mỗi người sẽ có một phút để nói ra kết luận của mình.",
      "audio": "talk2-0"
     }
    ],
    "vote": [
     {
      "sfx": "heartbeat",
      "say": "Đến lúc bỏ phiếu. Mỗi người một lá phiếu kín. Ai đã giết ông Lương Bá Thịnh?",
      "audio": "vote-0",
      "mood": "slow"
     }
    ],
    "reveal": [
     {
      "sfx": "dawn",
      "say": "Trời đã sáng. Tiếng xe công an vọng lên từ con đèo.",
      "audio": "reveal-0",
      "mood": "calm"
     }
    ]
   },
   "imgOwn": [
    "V1-04",
    "T-01",
    "V2-05",
    "V2-06",
    "V2-08",
    "V2-10"
   ],
   "characters": [
    {
     "id": "NV1",
     "name": "Lương Minh Quân",
     "short": "Quân",
     "age": 35,
     "gender": "nam",
     "role": "Con trai duy nhất của ông Thịnh",
     "look": "Áo khoác dạ nâu",
     "room": "Phòng Quân",
     "color": "#b9894f",
     "story": [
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
     ],
     "missionsText": [
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+5 điểm).",
      "Khi bỏ phiếu, đa số mọi người tin rằng cha tôi chết sau lúc mất điện 22:50 (+2 điểm).",
      "Giữ kín phòng tôi: giấy ủy quyền giả, xấp giấy tập ký và túi vàng trong ống ủng. Ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
     ],
     "culprit": true
    },
    {
     "id": "NV2",
     "name": "Hà Thu Lan",
     "short": "Bà Lan",
     "age": 42,
     "gender": "nữ",
     "role": "Vợ kế, cưới năm 1988",
     "look": "Áo dài nhung đỏ đô",
     "room": "Phòng Lan",
     "color": "#a8323e",
     "story": [
      "Tôi là Hà Thu Lan, bốn mươi hai tuổi. Người ta gọi tôi là bà Thịnh, vợ kế của ông chủ đồn điền Thịnh Phát. Mười năm trước tôi còn đứng hát ở một phòng trà ở Sài Gòn, dưới ánh đèn vàng và những tràng vỗ tay. Năm 1988 tôi cưới anh Thịnh. Ai cũng bảo tôi đổi giọng hát lấy vàng. Có lẽ họ đúng một nửa. Nửa còn lại là tôi đã từng nghĩ mình được yêu. Chúng tôi không có con. Mấy năm nay, căn biệt thự này lạnh hơn cả sương Đà Lạt. Anh Thịnh nghiêm khắc, đa nghi, nhìn tôi như nhìn một món đồ trang trí đã cũ.",
      "Trong nhà này không ai đứng về phía tôi. Quân, con chồng tôi, không thèm giấu vẻ khinh bỉ. Chú Tư quản gia trung thành với Quân hơn với tôi. Còn cô thư ký Diệp trẻ trung, kín đáo, được anh Thịnh đối xử dịu dàng đến lạ. Tôi không ngây thơ đến mức không hiểu điều đó có thể có nghĩa là gì. Người duy nhất còn lịch sự với tôi là bác sĩ Hiền. Ông khám cho tôi, kê cho tôi thuốc an thần Diazepam 5 mg, mỗi tối một viên, vì đã nhiều năm tôi không ngủ được nếu không có nó.",
      "Tôi cũng có một điều để không ngủ được. Ba năm nay tôi có anh Khoa, một nhạc công ở Sài Gòn, người duy nhất còn nhìn tôi như một người đàn bà. Tôi đã rút dần khoảng bốn mươi cây vàng từ tiền của chồng để Khoa mở một phòng trà, cái phòng trà chúng tôi hứa sẽ cùng nhau đứng hát. Tháng trước tôi biết anh Thịnh thuê thám tử. Bản báo cáo nằm trong một phong bì vàng trong két sắt thư phòng. Tôi biết mã két là 1986, năm bà Ngân mất, vì từng đứng sau cửa nhìn anh mở. Nghĩ mà xem: ông ta dùng năm người vợ cũ chết làm mã két, còn tôi sống bên cạnh mười năm chẳng được nhớ đến. Nếu phong bì ấy đến tay luật sư, tôi sẽ ra đi tay trắng với cái danh đàn bà ngoại tình, lừa tiền chồng. Khoa cũng sẽ bị lôi vào. Còn nếu bây giờ người ta biết chuyện này, người vợ có tình nhân, sắp bị gạch tên khỏi di chúc, sẽ là người đầu tiên họ nhìn vào.",
      "Trong bữa tối, khi anh Thịnh nói \"trong nhà này có người đã phản bội tôi\", tôi biết đó là nói mình. Mai luật sư đến lúc 9 giờ. Tôi chỉ còn đêm nay.",
      "20:30 tôi về phòng trên tầng hai, viết dở một bức thư cho Khoa. 21:50 tôi xuống bếp tự pha một cốc trà gừng mật ong. Chú Tư đòi pha giúp, tôi gạt đi. Tôi quay lưng lại, đổ gói bột hai viên thuốc ngủ đã nghiền sẵn vào cốc, vo gói giấy ném vào sọt rác. Tôi không chắc lão Tư có thấy không. Kế hoạch rất đơn giản: anh Thịnh ngủ say, nửa đêm tôi vào mở két lấy phong bì vàng. Thuốc ngủ không giết ai. Tôi chỉ cần một đêm anh ta không mở mắt.",
      "22:00, lúc đi qua hành lang, tôi nghe chuông đồng hồ điểm 10 giờ và thấy Quân ngồi uống rượu ở phòng khách. Trong thư phòng, anh Thịnh nhấp vài ngụm rồi đặt cốc xuống, nhìn tôi: \"Ngày mai em sẽ biết anh biết những gì.\" 22:10 tôi ra về, cốc trà còn gần đầy. Tôi lo anh uống không đủ để ngủ say.",
      "Tôi lên phòng ngồi chờ trong bóng tối, tai dỏng từng tiếng động. Khoảng 22:25 tôi nghe cửa phòng bác sĩ Hiền, ngay đối diện phòng tôi, mở ra. Sàn gỗ kêu cót két theo bước chân đi về phía cầu thang phụ rồi xuống dưới. 22:48 tôi nghe tiếng chân ông Hiền đi lên từ cầu thang phụ, cánh cửa phòng đối diện đóng lại. 22:50 điện vụt tắt. Chừng một phút sau lại có tiếng chân lên cầu thang phụ, lần này nặng và vội, đế giày ướt kêu chèm chẹp trên sàn gỗ, đi thẳng qua cửa phòng tôi về phía cuối hành lang, nơi có phòng Quân. Tôi ngồi yên trong bóng tối, lần mò tìm diêm. Khoảng 22:54 cửa phòng đối diện lại mở, bước chân ông Hiền đi về phía cầu thang chính, có ánh đèn pin lia qua khe cửa phòng tôi. Một phút sau dưới nhà có tiếng đồ vỡ rất lớn.",
      "22:58 tôi cầm nến xuống phòng khách. Bác sĩ Hiền đã ngồi đó với cây đèn pin, vẫn chiếc áo len kem lúc ăn tối, mặt trắng bệch. Ông bảo: \"Tôi vừa ở trên phòng xuống, mất điện quá.\" Rồi chú Tư bước vào, nói lỡ tay làm vỡ cái bình trước cửa thư phòng, gõ cửa mà không thấy ông chủ trả lời. Tim tôi thót lại. Tôi vội nói: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền anh ấy.\" Tôi sợ ai bước vào cũng sẽ thấy cốc trà. 23:00 Quân và cô Diệp xuống. 23:05 tôi nhờ Quân ra nhà xe nổ máy phát, để bớt người mà lẻn vào thư phòng.",
      "Nhưng tôi không đi đâu được. Từ 23:05 đến 23:30 bác sĩ Hiền ngồi lặng bên lò sưởi cạnh tôi, cứ nhìn đồng hồ đeo tay rồi thở dài như người chờ một bản án. Ông ngồi đó thì tôi không dám đứng dậy. Rồi 23:30 cô Diệp hét lên.",
      "Tôi đã bỏ thuốc vào cốc trà của chồng. Nhưng tôi thề có trời, tôi không giết anh ấy. Giờ đây tôi phải chứng minh điều đó mà không để cái phong bì vàng bị mở ra trước mặt mọi người."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết chồng tôi (+3 điểm).",
      "Giấu chuyện tôi qua lại với anh Khoa ở Sài Gòn. Anh Thịnh đã thuê thám tử theo dõi, bản báo cáo kèm ảnh chụp lén nằm trong phong bì màu vàng ở két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV3",
     "name": "Đỗ Văn Hiền",
     "short": "Bác sĩ Hiền",
     "age": 61,
     "gender": "nam",
     "role": "Bạn thân, bác sĩ riêng của gia đình 25 năm",
     "look": "Sơ mi kẻ, khoác áo len cardigan",
     "room": "Phòng Hiền",
     "color": "#cfc3a3",
     "story": [
      "Tôi là Đỗ Văn Hiền, sáu mươi mốt tuổi, bác sĩ. Cả vùng Đà Lạt này gọi tôi là \"ông bác sĩ hiền\", vừa theo tên, vừa theo tính. Hai mươi lăm năm tôi là bác sĩ riêng của nhà họ Lương. Tôi và Thịnh là bạn học từ thời còn đi chân đất. Vợ tôi mất đã lâu, tôi không có con, nên thằng Quân với tôi chẳng khác gì con ruột. Chính vì thế mà cái tội của tôi với nó mới nặng đến vậy.",
      "Tháng 3 năm 1986, bà Ngân, mẹ thằng Quân, lên cơn hen nặng giữa đêm. Tối hôm đó tôi đã uống rượu. Tôi vẫn đến, vẫn tiêm, và tôi tiêm nhầm liều gấp mười. Chị ấy đi trước khi trời sáng. Tôi ký giấy chứng tử ghi nhồi máu cơ tim bằng chính bàn tay đã cầm ống tiêm. Thịnh biết hết. Anh ta không tố cáo tôi. Anh ta làm điều còn tệ hơn: giữ lấy nó. Mười năm nay, hễ Thịnh cần một chữ ký bác sĩ là tôi phải ký. Năm 1989, một công nhân phun thuốc tên Nguyễn Văn Bảy chết vì ngộ độc thuốc trừ sâu ở đồn điền, và tôi đã ký tờ giấy ghi \"sốt rét\". Toàn bộ chuyện năm 1986 Thịnh cất trong một phong bì màu xanh, khóa trong két sắt thư phòng. Tôi sống mười năm như một con chó bị xích, và cái xích ấy nằm trong két.",
      "Việc tôi giấu không phải chỉ vì sợ đi tù. Nếu sự thật lộ ra, ba mươi năm làm nghề của tôi, từng ca đỡ đẻ, từng đêm thức trắng bên giường bệnh, sẽ chỉ còn lại một dòng: kẻ say rượu giết người rồi làm giấy tờ giả. Và thằng Quân, đứa duy nhất còn gọi tôi bằng hai tiếng \"chú Hiền\" bằng cả tấm lòng, sẽ biết người nó tin nhất đã giết mẹ nó. Điều đó tôi không chịu nổi.",
      "Trong bữa tối nay, Thịnh nói về \"những chuyện từ mười năm trước\" mà Quân phải được biết. Rồi anh ta ghé tai tôi: \"Mười giờ rưỡi qua thư phòng. Tôi có chuyện.\" Từ 20:30 đến 21:30 tôi ngồi đánh cờ với Quân ở phòng khách, trong chiếc áo len cardigan màu kem. Tôi không nhìn nổi ván cờ, tay cầm quân run lẩy bẩy, thua nó hai ván. 21:30 tôi viện cớ mệt để lên phòng và đi đi lại lại đến mòn cả sàn.",
      "22:25 tôi rời phòng, đi cầu thang phụ xuống hành lang đông để không ai thấy. 22:30 tôi bước vào thư phòng, đúng lúc đồng hồ quả lắc đánh một tiếng báo mười rưỡi. Thịnh nói anh ta bị ung thư gan, sống không quá nửa năm, sáng mai sẽ nói hết chuyện năm 1986 và năm 1989 với Quân và luật sư. Khoảng 22:40 anh ta mở két, lấy phong bì xanh ra đặt trước mặt tôi, rồi cúi xuống cất lại và khóa két. Tôi van xin. Ông bác sĩ sáu mươi mốt tuổi quỳ xuống van xin. Thịnh chỉ nói: \"Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\"",
      "Anh ta vừa nói vừa uống cạn cốc trà gừng bà Lan mang vào, rồi ngáp dài, ngả người vào ghế bành, mí mắt sụp xuống. Tôi là bác sĩ, tôi biết vị đắng ấy: thuốc an thần tôi kê cho bà Lan. Tôi không nói gì. 22:48 Thịnh phẩy tay bảo tôi về. Lúc tôi ra, anh ta còn sống, ngồi gà gật trong ghế, két đã khóa, đèn điện còn sáng. Ra tới hành lang, tôi nghe trong góc tối cạnh tủ kính có tiếng sột soạt, như tiếng áo dạ ướt cọ vào gỗ, và mùi thuốc lá Jet. Tôi không dám quay lại nhìn. Tôi lên cầu thang phụ, vừa về tới phòng thì 22:50 điện tắt.",
      "Tôi ngồi trong bóng tối mấy phút, nghe bên phòng bà Lan có tiếng đi lại, tiếng lục lọi. 22:54 tôi cầm đèn pin đi xuống bằng cầu thang chính. Tới chiếu nghỉ thì 22:55 có tiếng vỡ rất lớn ở phía thư phòng, rồi tiếng gõ cửa và giọng Tư gọi to \"Ông ơi, con lỡ tay làm vỡ bình\", to đến mức tôi nghĩ cả nhà đều nghe. Tôi ngồi xuống phòng khách. 22:58 bà Lan cầm nến xuống, rồi Tư vào, nói gõ cửa không ai trả lời. Bà Lan gạt đi: \"Anh Thịnh chắc ngủ rồi, đừng làm phiền.\" Tôi gật đầu theo. Tôi vừa thấy Thịnh gà gật trong ghế, tôi tin anh ta ngủ thật. 23:00 Quân và cô Diệp xuống. Từ 23:05 tôi ngồi bên lò sưởi cạnh bà Lan, không nói nổi câu nào, cứ nhìn đồng hồ đeo tay mà đếm từng giờ đến sáng.",
      "23:30 cô Diệp hét lên. Tôi quỳ xuống bên người bạn của mình. Người còn ấm, đồng hồ quả lắc dừng ở 23:15, và tôi nói theo nó: chết khoảng 15 đến 20 phút trước. Tôi ngửi thấy mùi thuốc an thần trong đáy cốc trà gừng và nói to điều đó lên. Lúc mọi người xúm lại, tôi thấy Quân giấu bàn tay trái quấn khăn tay; hai ngón tay sưng tím, là vết bẻ, không phải vết ngã. Rồi tôi thấy két sắt mở hé. Chưa đầy mười phút trước khi mất điện, chính mắt tôi nhìn Thịnh khóa nó lại. Có ai đó đã vào đây sau tôi, khi anh ta còn sống.",
      "Trước mặt mọi người, câu chuyện của tôi phải là: \"21:30 tôi lên phòng đọc sách, không ra khỏi phòng cho đến khi mất điện, 22:54 thì xuống phòng khách. Tối nay tôi không hề vào thư phòng.\" Vì tôi biết: tôi là người cuối cùng ở cùng Thịnh trước khi mất điện, tôi có lý do lớn nhất trên đời để muốn anh ta im miệng, và nếu có ai nhìn thấy tôi qua cửa sổ, tôi sẽ là người đầu tiên bị treo cổ. Phong bì xanh vẫn nằm trong két. Tôi không giết Thịnh. Đêm nay tôi phải tìm ra ai đã làm, mà không để cái phong bì xanh bị mở ra trước mặt thằng Quân."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết Thịnh (+3 điểm).",
      "Chuyện năm 1986 không bị lộ. Phong bì xanh vẫn nằm trong két sắt thư phòng, ở vòng điều tra 2 ai lục thư phòng là có thể rút được. Nếu đến hết ván chưa ai đưa nó ra cho cả bàn xem, tôi được +2 điểm.",
      "Cuối ván, tôi không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    },
    {
     "id": "NV4",
     "name": "Tô Ngọc Diệp",
     "short": "Cô Diệp",
     "age": 28,
     "gender": "nữ",
     "role": "Thư ký riêng, mới làm 8 tháng",
     "look": "Sơ mi xanh, khoác áo len cardigan",
     "room": "Phòng Diệp",
     "color": "#4f7fa8",
     "story": [
      "Ở biệt thự Hoa Sứ, ai cũng gọi tôi là cô Diệp, thư ký Tô Ngọc Diệp, hai mươi tám tuổi, gõ máy chữ nhanh và ít nói. Không ai biết tên thật của tôi là Nguyễn Ngọc Diệp. Tôi lấy họ mẹ để không ai trong đồn điền này nhớ ra cái tên Nguyễn Văn Bảy.",
      "Ba tôi là công nhân phun thuốc ở đồn điền Thịnh Phát. Năm 1989, khi tôi hai mươi mốt tuổi, ba đi làm về sau một ca phun thuốc, nôn thốc nôn tháo, rồi co giật trên chiếc chõng tre. Mấy chú cùng tổ cũng ngã bệnh. Ba mất sau hai ngày. Giấy chứng tử ghi \"sốt rét\", chữ ký bác sĩ nguệch ngoạc đến mức tôi không đọc ra tên ai. Nhà tôi nhận hai cây vàng \"tiền phúng\" kèm lời dặn đừng nói lung tung. Mẹ tôi cầm hai cây vàng đó mà khóc, vì nhà nghèo quá nên không dám trả lại.",
      "Bảy năm sau, tôi học đánh máy, đổi họ, xin vào làm thư ký cho chính người đàn ông đã mua sự im lặng của nhà tôi. Tám tháng nay ngày nào tôi cũng gõ thư cho ông ta, pha trà cho ông ta, và chờ. Tôi tin hồ sơ về những công nhân ngã bệnh năm 1989 nằm trong két sắt thư phòng. Đó là thứ duy nhất có thể trả lại cho ba tôi một cái chết có tên thật. Tôi phải giấu mình là ai. Một đứa con gái đổi họ để lẻn vào nhà kẻ thù, đêm nay lại là người đầu tiên thấy xác ông ta: người ta chỉ cần biết đến đó là đã đủ kết tội tôi, không cần nghe thêm chữ nào.",
      "Kỳ lạ là ông Thịnh đối xử với tôi tốt đến lạ. Bà Lan vì thế mà nhìn tôi như nhìn kẻ thù. Cậu Quân từng tán tỉnh, tôi né đi. Chỉ có chú Tư quản gia là hiền lành, hay phần cơm cho tôi. Còn bác sĩ Hiền thì tôi chỉ biết là bác sĩ của gia đình.",
      "Tối nay trời lạnh, tôi khoác chiếc áo len cardigan màu kem mẹ đan cho, cúc sừng hai lỗ, mặc suốt bữa tối. 21:10, ông Thịnh gọi tôi vào thư phòng đọc cho tôi đánh máy tờ \"Việc sáng 25/12\". Có một dòng tôi nhớ nguyên: \"10:00 — Nói với Quân chuyện mẹ nó năm 1986. Bác sĩ Hiền phải có mặt.\" Tôi không hiểu chuyện 1986 là gì. Khi ông mở két cất bản chính, tôi thấy bên trong có ba phong bì: xanh, vàng và nâu. Phong bì nâu ghi \"Cầu Đất 1989\". Tim tôi đập mạnh đến mức tôi sợ ông nghe thấy. Tôi kịp nhìn ông xoay mã: 1, 9, 8, còn số cuối bị tay ông che mất. 21:40 ông cho tôi về.",
      "Tôi ngồi trong phòng mình ở cánh tây, nghe cậu Quân cãi nhau với cha từ 21:45 đến 21:55, nghe chuông 10 giờ. 22:33 tôi sang cánh đông xem ông Thịnh đã đi ngủ chưa, vì tôi định nửa đêm thử mã két. Từ 22:35 đến 22:37 tôi đứng nín thở ngoài cửa thư phòng. Tôi nghe giọng ông Thịnh, mệt mỏi: \"...Mười năm rồi, tôi không giữ nổi nữa. Sáng mai tôi nói với Quân.\" Rồi một giọng đàn ông khác, trầm và nhỏ, tôi chỉ nghe được \"...anh Thịnh... xin anh...\". Sợ bị bắt gặp, tôi rời đi. Nói ra điều này thì tôi phải thú nhận mình đứng nghe trộm, và người ta sẽ hỏi tại sao.",
      "22:38 tôi đi thẳng qua phòng ăn vào bếp, không gặp ai trên đường. Chú Tư đang ngồi cạnh bếp lò, ấm nước đang sôi, người chú phảng phất mùi rượu. Tôi xin nước nóng rồi ngồi lại nói chuyện cho tay bớt run. 22:45 cậu Quân vào từ cửa sau, ướt sũng, giày dính bùn, xin chú Tư đừng nói với ai. 22:47 tôi về phòng. 22:50 mất điện. 22:55 có tiếng đồ vỡ.",
      "23:00 tôi cầm đèn pin nhỏ xuống phòng khách. Mọi người đều ở đó, bác sĩ Hiền mặc áo len kem ngồi lặng bên lò sưởi. Cậu Quân xuống sau tôi một chút, tóc còn ướt, đã thay quần áo, tay trái nhét sâu trong túi quần. Lúc ở bếp 22:47 cậu nói lên lầu, vậy mà mười ba phút sau tóc cậu vẫn nhỏ nước. Từ 23:10 đến 23:20 tôi đi lấy thêm nến ở tủ chăn khăn đầu cầu thang phụ tầng hai, tiện ghé phòng cởi áo len vắt lên ghế. Trên tay vịn cầu thang phụ, đèn pin của tôi lia qua một vệt gì sẫm màu, tôi không để ý. 23:28 tôi nói sẽ mang nến cho ông chủ, thật ra là muốn biết ông đã ngủ say chưa. Cửa thư phòng không khóa. Ông nằm sấp cạnh két mở, đèn dầu chưa thắp. Tôi chạm vào tay ông: đã lạnh. Tôi hét lên. Trong nửa phút trước khi mọi người chạy tới, tôi kịp liếc vào két: phong bì xanh, vàng và nâu vẫn còn đủ, chỉ có một khoảng trống ở ngăn trên, vài sợi chỉ đỏ vương lại. Phong bì của ba tôi nằm cách tay tôi một gang, và tôi đã không dám lấy.",
      "Tôi không giết ông ta, dù bảy năm nay tôi đã mơ đến cái chết của ông ta không biết bao nhiêu lần. Nói ra chuyện đứng nghe trộm lúc 22:35 thì tôi phải giải thích vì sao, và mọi chuyện sẽ dẫn đến tên thật của tôi. Đêm nay tôi phải cầm được phong bì nâu, không để ai biết tôi là con gái của ai, và nếu được, để kẻ giết người phải trả giá thay vì một người vô tội."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ông Thịnh (+3 điểm).",
      "Lấy được phong bì màu nâu trong két sắt thư phòng (danh sách công nhân ngộ độc năm 1989 và giấy chứng tử của ba tôi), và cuối ván nó đang nằm trong tay tôi (+2 điểm).",
      "Giữ kín căn phòng của tôi: tấm ảnh ba tôi và giấy khai sinh ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +1 điểm."
     ]
    },
    {
     "id": "NV5",
     "name": "Mai Văn Tư",
     "short": "Chú Tư",
     "age": 58,
     "gender": "nam",
     "role": "Quản gia, làm cho nhà họ Lương 32 năm",
     "look": "Áo đen quản gia",
     "room": "Phòng Tư",
     "color": "#6f7a68",
     "story": [
      "Tôi là Mai Văn Tư, năm mươi tám tuổi, quản gia nhà họ Lương. Tôi vào làm ở đây từ năm hai mươi sáu tuổi, tính đến nay đã ba mươi hai năm. Tôi thuộc từng tiếng kẹt của cánh cửa, từng bậc thang kêu cót két, từng tiếng chuông của chiếc đồng hồ quả lắc trong thư phòng. Tối nào đúng 18 giờ tôi cũng lên dây nó và chỉnh giờ theo đài, rồi ghi vào sổ công việc. Hai chục năm nay nó chưa sai một phút.",
      "Cậu Quân do tay tôi bế từ lúc còn đỏ hỏn. Bà Ngân mất rồi, ông chủ bận bịu, nên cậu lớn lên bên cạnh tôi nhiều hơn bên cha. Cậu hư thì tôi biết, nhưng với tôi cậu vẫn là thằng bé hay trốn ra vườn trà. Ông chủ nghiêm khắc, nhưng ông từng cưu mang tôi lúc khó, cái ơn ấy tôi chưa bao giờ quên. Bà Lan thì tôi không ưa, người đàn bà bước vào nhà khi mộ bà Ngân cỏ còn chưa xanh. Bác sĩ Hiền thì tôi quen mấy chục năm. Cô Diệp hiền lành, dễ mến, tôi hay để phần cơm cho cô.",
      "Vợ tôi mất sớm, con trai tôi mất vì tai nạn, để lại thằng Bin. Năm 1994 thằng Bin bị bệnh tim, bác sĩ nói phải mổ ở Sài Gòn, không mổ thì không qua nổi năm. Tôi không có tiền. Tôi cũng không dám hỏi ông chủ, vì cả đời ông chưa cho ai vay một đồng. Thế là tôi làm cái việc cả đời tôi chưa từng nghĩ mình sẽ làm. Tôi lén đem bán chiếc bình men lam Chu Đậu thế kỷ 15 trong tủ kính hành lang cho một tay buôn đồ cổ, được mười tám cây vàng, rồi đặt vào đó một chiếc bình giả làm ở Bát Tràng. Thằng Bin được mổ, giờ nó chạy nhảy khỏe mạnh. Hai năm không ai hay biết. Đêm nào tôi cũng đi ngang cái tủ kính đó và cúi mặt xuống.",
      "Nếu chuyện này lộ ra, tôi thành thằng ăn cắp già trước mặt cậu Quân. Tôi sẽ đi tù, thằng Bin không còn ai nuôi. Chưa kể, đêm nay ông chủ chết, mà tôi lại là người đập vỡ cái bình ngay trước cửa thư phòng. Người ta sẽ chẳng cần hỏi thêm gì.",
      "Tối nay trong bữa ăn, ông chủ nói trước mặt mọi người: \"Tư, trước 11 giờ đêm nay mang cái bình Chu Đậu vào thư phòng, mai luật sư xem để định giá.\" Tôi cầm muôi canh mà tay run. Một người biết xem đồ cổ chỉ cần lật đáy bình là biết. 21:00 tôi mang ấm trà vào thư phòng, ông dặn lại lần nữa: \"Trước 11 giờ mang cái bình vào đây.\" Tôi quyết định rồi: cái bình sẽ \"vô tình\" vỡ.",
      "Tôi rửa bát đến 21:50 thì bà Lan xuống bếp tự pha trà gừng, không cho tôi đụng tay vào. Tôi thấy bà lấy từ túi áo ra một gói giấy nhỏ, quay lưng về phía tôi. Từ 22:00 đến 22:30 tôi ngồi trong phòng riêng sau bếp, uống mấy chén rượu cho có gan. 22:00 nghe chuông đồng hồ. 22:20 nghe cửa sau bếp kẹt mở, có ai đó ra ngoài. 22:30 tôi ra bếp đun nước. 22:38 cô Diệp vào xin nước nóng rồi ngồi lại nói chuyện, cô có vẻ bồn chồn lắm. 22:45 cậu Quân vào cửa sau, ướt như chuột lột, giày đầy bùn, xin tôi đừng nói với ai. Tôi gật đầu, như mọi lần. 22:47 cô Diệp về phòng, cậu Quân lên lầu, tôi ngồi lại một mình.",
      "22:50 mất điện. Tôi nghĩ trời giúp mình. 22:52 tôi thắp nến, lên hành lang đông, lấy cái bình trong tủ kính. Dưới ánh nến tôi thấy trên sàn đá có mấy vệt bùn đỏ còn ướt, đi từ góc tủ kính tới cửa thư phòng rồi về phía cầu thang phụ. Cả nhà tối nay chỉ có một người đi ngoài mưa về. Tôi lấy vạt áo chùi đi, chẳng kịp nghĩ vì sao. 22:55, trước cửa thư phòng, tôi buông tay cho nó rơi xuống sàn đá. Tiếng vỡ vang cả nhà. Tôi gõ cửa: \"Ông ơi, con lỡ tay làm vỡ bình.\" Không ai trả lời. Khe cửa tối om, không một tia sáng. Tôi nghĩ ông đã ngủ nên không dám mở cửa. Giờ nghĩ lại, giá lúc ấy tôi mở cửa ra...",
      "22:58 tôi về phòng khách. Bác sĩ Hiền ngồi đó với cây đèn pin, vẫn áo len kem, rồi bà Lan cầm nến xuống. Bà Lan bảo đừng làm phiền ông chủ. 23:00 cậu Quân và cô Diệp xuống. Cậu Quân giấu tay trái trong túi, nhăn mặt mỗi khi cử động. Chính lúc ấy tôi thấy có gì đó sai: đáng lẽ phải có chuông 11 giờ từ thư phòng vọng ra, vậy mà cả nhà ngồi đó không ai nghe thấy gì. Cái đồng hồ ấy chưa bao giờ sai. Từ 23:05 đến 23:25 tôi ra nhà kho sau bếp tìm đèn bão, một mình, lục mãi mới thấy. 23:25 tôi quay lại phòng khách, năm phút sau thì nghe cô Diệp hét.",
      "Tôi không giết ông chủ. Tôi là kẻ trộm, nhưng không phải kẻ giết người. Đêm nay tôi phải giữ kín chuyện cái bình, và bằng mọi giá không để ai đổ tội cho cậu Quân."
     ],
     "missionsText": [
      "Bỏ phiếu trúng người thật sự đã giết ông chủ (+3 điểm).",
      "Giấu chuyện tôi lén bán chiếc bình men lam Chu Đậu của ông chủ để lấy tiền mổ tim cho thằng cháu. Tờ biên nhận bán bình và giấy ra viện của cháu đang nằm trong phòng tôi, ở vòng điều tra 2 ai lục phòng tôi là có thể tìm thấy. Nếu đến hết ván chưa ai đưa chúng ra cho cả bàn xem, tôi được +2 điểm.",
      "Bảo vệ cậu Quân: cuối ván, cậu ấy không phải người bị cả bàn bỏ phiếu nhiều nhất (+1 điểm)."
     ]
    }
   ],
   "cards": {
    "scene": [
     {
      "id": "V1-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thi thể",
      "text": "Ông Thịnh nằm sấp trước két sắt mở hé, đầu hướng vào két. Vết thương sâu ở sau đầu, lệch về bên phải. Không có dấu vật lộn. Dưới gầm bàn có chiếc chặn giấy bằng đồng hình con nghê, nặng chừng 1,5 kg, đáy dính máu, có vẻ đã bị lau qua. Két sắt mở hé, bên trong còn đủ ba phong bì xanh, vàng và nâu; ngăn trên có một vệt sạch bụi hình vuông cỡ một bàn tay, vương vài sợi chỉ đỏ, như vừa có một cái túi vải bị lấy đi.",
      "kind": "Then chốt",
      "gm": "Bị đánh từ phía sau, vết bên phải: người ra tay dùng tay phải. Thứ bị lấy là túi vàng (tìm thấy ở phòng Quân). Không ai lấy phong bì bí mật."
     },
     {
      "id": "V1-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đồng hồ quả lắc",
      "text": "Kim chỉ 23:15. Quả lắc đứng yên; giữa quả lắc và thành hộp có chèn một mẩu giấy gấp nhỏ. Mặt kính nguyên, đồng hồ không đổ.",
      "kind": "Then chốt",
      "gm": "Đồng hồ bị dừng có chủ ý. Giờ 23:15 là giả."
     },
     {
      "id": "V1-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Đèn dầu",
      "text": "Trên bàn có đèn dầu đầy dầu, bấc trắng chưa từng cháy. Hộp diêm bên cạnh còn nguyên, chưa que nào bị quẹt. Lò sưởi đã tắt, tro nguội.",
      "kind": "Then chốt",
      "gm": "Nếu ông Thịnh còn sống và còn thức lúc mất điện 22:50, ông đã thắp đèn."
     }
    ],
    "r1": [
     {
      "id": "V1-04",
      "star": false,
      "loc": "Thư phòng",
      "title": "Cốc trà gừng",
      "text": "Cốc trà gừng mật ong chỉ còn chừng một phần tư. Đáy có cặn bột trắng, mùi đắng của thuốc.",
      "kind": "Nhiễu",
      "gm": "Ông Thịnh uống gần hết thuốc ngủ của Lan nên lờ đờ, không chống cự được."
     },
     {
      "id": "V1-06",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản đánh máy",
      "text": "Tờ \"VIỆC SÁNG 25/12\": 9:00 Luật sư Phạm, ký di chúc mới, đưa luật sư phong bì vàng. 10:00 Nói với Quân chuyện mẹ nó năm 1986, bác sĩ Hiền phải có mặt. 11:00 Tư: chuyện cái bình. 14:00 Gọi Cầu Đất hỏi lô đất 20 ha, ai đã đến xem? Phong bì nâu: gửi luật sư mang về Sài Gòn.",
      "kind": "Động cơ",
      "gm": "Cho cả năm người một động cơ."
     },
     {
      "id": "V1-08",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Mảnh bình vỡ",
      "text": "Mảnh gốm men lam vương đầy sàn trước cửa thư phòng, có vài giọt sáp nến. Một mảnh đáy in mực xanh: \"Bát Tràng 1993\".",
      "kind": "Động cơ",
      "gm": "Bình Chu Đậu thế kỷ 15 là đồ giả. Trỏ về Tư."
     },
     {
      "id": "V1-09",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Cầu thang phụ",
      "text": "Trên tay vịn cầu thang phụ (nối hành lang đông với tầng 2), ngang tầm tay có một vệt nâu đỏ nhỏ đã khô. Mấy bậc dưới cùng có vệt bùn đỏ, như ai đó đi giày ướt bước lên.",
      "kind": "Then chốt",
      "gm": "Hung thủ rời hiện trường lên tầng 2 bằng cầu thang phụ, giày dính bùn vườn. Tối nay chỉ Quân đi ngoài mưa."
     },
     {
      "id": "V1-10",
      "star": false,
      "loc": "Vườn",
      "title": "Dấu giày",
      "text": "Dưới cửa sổ thư phòng có dấu giày nam cỡ lớn in trên bùn đỏ, mũi giày quay vào cửa sổ, rồi đi tiếp về phía cửa sau bếp. Cửa sổ vẫn cài chốt từ bên trong, rèm hở một khe, bậu cửa khô ráo: người này chỉ đứng ngoài nhìn vào.",
      "kind": "Nhiễu",
      "gm": "Của Quân lúc 22:38 đứng nhìn qua khe rèm. Cửa sổ cài trong: Quân không vào từ vườn, nhưng có thể vào bằng cửa sau bếp và hành lang. Người chơi cũ sẽ loại Quân ở đây: bẫy."
     },
     {
      "id": "V1-11",
      "star": false,
      "loc": "Vườn",
      "title": "Cổng sau",
      "text": "Ở cổng sau có một đầu lọc thuốc lá Jet còn mới, đúng loại Quân hút cả tối ở phòng khách, và vết bánh xe máy lạ trên đất ướt, như vừa có người đi xe máy tới rồi quay về.",
      "kind": "Nhiễu",
      "gm": "Quân ra cổng sau gặp người đòi nợ (Hai Sẹo). Nối với giấy nợ ở phòng Quân."
     },
     {
      "id": "V1-13",
      "star": false,
      "loc": "Bếp",
      "title": "Sổ công việc của chú Tư",
      "text": "\"24/12. 18:00 lên dây, chỉnh giờ đồng hồ thư phòng theo đài, đúng giờ. Đồng hồ đánh chuông mỗi giờ, một tiếng mỗi nửa giờ.\"",
      "kind": "Then chốt",
      "gm": "Đồng hồ chạy đúng. Nếu chạy đến 23:15 thì phải có chuông 23:00, mà không ai nghe."
     },
     {
      "id": "V1-14",
      "star": false,
      "loc": "Phòng khách",
      "title": "Gói giấy cạnh lò sưởi",
      "text": "Trong sọt rác cạnh lò sưởi phòng khách có một gói giấy nhỏ vo tròn, còn dính bột trắng. Giấy in tên một nhà thuốc ở Đà Lạt và dòng \"Đơn của bà Hà Thu Lan\".",
      "kind": "Nhiễu",
      "gm": "Lan bỏ thuốc ngủ vào trà gừng lúc 22:00 khi đi ngang phòng khách. Thuốc làm ông Thịnh buồn ngủ, không phải thứ giết ông."
     },
     {
      "id": "V1-15",
      "star": false,
      "loc": "Hành lang đông",
      "title": "Tủ kính",
      "kind": "Động cơ",
      "text": "Tủ kính ở hành lang đông còn một chỗ trống trên đế gỗ, tấm nhãn đồng ghi \"Bình men lam Chu Đậu, thế kỷ 15\". Chốt tủ có vết cạy cũ đã được đánh xi che lại. Lớp bụi dưới đế bình mỏng hơn hẳn các ngăn khác, như chiếc bình từng bị nhấc ra rồi đặt cái khác vào.",
      "gm": "Bình thật đã bị đánh tráo từ lâu. Cùng mảnh \"Bát Tràng 1993\" chỉ về bí mật của Tư."
     },
     {
      "id": "V1-16",
      "star": false,
      "loc": "Bếp",
      "title": "Hai chiếc chén",
      "kind": "Hỗ trợ",
      "text": "Trên bàn bếp có ấm nước gần cạn và hai chiếc chén: một chén nước gừng còn vết son môi nhạt, một chén rượu thuốc. Hai chiếc ghế kéo sát nhau cạnh bếp lò. Cây nến trên bàn cháy dở, sáp chảy thành vệt dài.",
      "gm": "Diệp và Tư ngồi cùng nhau trong bếp từ 22:38 đến 22:47, làm chứng cho nhau đúng lúc án mạng xảy ra."
     },
     {
      "id": "V1-17",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thảm cạnh két",
      "kind": "Then chốt",
      "text": "Trên tấm thảm cạnh két sắt có mấy vệt bùn đỏ còn ẩm, in nửa đế giày nam cỡ lớn, mũi giày hướng về phía két. Cạnh đó là một đầu lọc thuốc lá Jet bị giẫm bẹp.",
      "gm": "Người đi giày bùn từ vườn đã vào thư phòng, đứng ngay sau lưng nạn nhân. Bùn đỏ giống dấu giày dưới cửa sổ (V1-10)."
     }
    ],
    "twist": [
     {
      "id": "T-01",
      "star": false,
      "loc": "Thư phòng",
      "title": "Lật thi thể",
      "text": "Khi lật thi thể để đặt lên sofa, mọi người thấy dưới ngực ông Thịnh một chiếc cúc áo bằng sừng màu nâu sẫm, loại 4 lỗ, to bằng đốt ngón tay cái, còn vướng mấy sợi dạ nâu ẩm. Tay phải ông nắm chặt.",
      "kind": "Then chốt",
      "gm": "Cúc áo khoác dạ nâu của Quân. Người chơi cũ nhớ chiếc cúc 2 lỗ của bản trước sẽ nghĩ đến áo len, nhưng đây là cúc 4 lỗ, sợi dạ."
     },
     {
      "id": "T-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Thư bệnh viện",
      "text": "Trong túi áo gi-lê của ông Thịnh: thư của Bệnh viện Chợ Rẫy, ngày 2/12/1996: \"Ung thư gan giai đoạn cuối, tiên lượng 3 đến 6 tháng.\"",
      "kind": "Động cơ",
      "gm": "Giải thích vì sao ông muốn nói hết sự thật. Hiền không phải người khám cho ông."
     },
     {
      "id": "T-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Bản nháp di chúc mới",
      "text": "Trong ngăn kéo bàn: \"Quân thừa kế đồn điền, với điều kiện không bán đất trong 10 năm. Lan: căn nhà ở Sài Gòn, không gì thêm. Một phần ba vàng và tiền: cho con gái của Nguyễn Văn Bảy, công nhân đồn điền mất năm 1989, để chuộc lỗi. Tư: 5 cây vàng cho thằng Bin chữa bệnh.\"",
      "kind": "Động cơ",
      "gm": "Bất ngờ cho Diệp và Tư. Lan mất gần hết."
     }
    ],
    "r2": [
     {
      "id": "V2-01",
      "star": true,
      "loc": "Thư phòng",
      "title": "Sổ tay da",
      "text": "Rơi khuất dưới gầm bàn. Trang cuối, nét bút máy: \"24/12. 22h30 — D. Phải nói cho xong, trước khi Quân nghe từ người khác.\"",
      "kind": "Then chốt",
      "gm": "D là \"Doctor\". Hiền ở thư phòng 22:30 đến 22:48. Mồi nghi Hiền."
     },
     {
      "id": "V2-02",
      "star": false,
      "loc": "Thư phòng",
      "title": "Mẩu giấy chèn quả lắc",
      "text": "Mở ra là một tờ nháp đánh máy bị vò, cùng nội dung tờ \"Việc sáng 25/12\" nhưng gõ sai vài chữ. Sọt rác thư phòng còn mấy tờ giống hệt.",
      "kind": "Nhiễu",
      "gm": "Kẻ chỉnh đồng hồ dùng giấy có sẵn tại chỗ. Dễ khiến người chơi nghi Diệp."
     },
     {
      "id": "V2-03",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì vàng",
      "text": "Báo cáo thám tử: bà Lan thường xuyên gặp anh Khoa, nhạc công ở Sài Gòn; ba năm qua chuyển cho anh ta khoảng 40 cây vàng.",
      "kind": "Động cơ",
      "gm": "Bí mật của Lan."
     },
     {
      "id": "V2-04",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì nâu",
      "text": "Ghi \"Cầu Đất 1989\". Danh sách 7 công nhân ngộ độc sau đợt phun thuốc tháng 8/1989, một người chết: Nguyễn Văn Bảy. Kèm bản sao giấy chứng tử ghi \"sốt rét\", chữ ký: BS Đỗ Văn Hiền.",
      "kind": "Động cơ",
      "gm": "Nối Hiền với chuyện 1989, cho thấy ông Thịnh nắm thóp Hiền."
     },
     {
      "id": "V2-05",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giày và áo khoác",
      "text": "Dưới gầm giường: đôi giày da cỡ 42 ướt sũng, đế bám bùn đỏ. Áo khoác dạ nâu treo trên ghế, ướt, thiếu chiếc cúc thứ hai (cúc sừng 4 lỗ, chỉ còn sợi chỉ đứt). Đồng hồ đeo tay trên bàn, dây mòn theo kiểu đeo tay phải. Trong chậu rửa: nước hồng nhạt và một chiếc khăn tay vò nhàu dính máu.",
      "kind": "Then chốt",
      "gm": "Cúc 4 lỗ khớp T-01. Bùn khớp V1-09, V1-17. Đeo đồng hồ tay phải: Quân thuận tay trái, nhưng xem V2-06."
     },
     {
      "id": "V2-06",
      "star": false,
      "loc": "Phòng Quân",
      "title": "Giấy ủy quyền",
      "text": "Giấy ủy quyền bán 20 ha đất ở Cầu Đất ngày 10/12/1996, ký tên Lương Bá Thịnh. Kèm mảnh giấy: \"Hai Sẹo: 60 cây. Hạn cuối Tết.\" Trong ngăn kéo có xấp giấy tập ký tên \"Lương Bá Thịnh\" hàng trăm lần, nét nghiêng phải đều tay, mực không nhòe một chữ. Nhét trong ống đôi ủng cao su ở góc phòng: một túi vải đỏ đựng 10 cây vàng.",
      "kind": "Động cơ",
      "gm": "Người thuận tay trái viết thường quệt nhòe mực; xấp giấy này viết bằng tay phải rất thạo: Quân dùng được tay phải. Túi vàng bị lấy từ két (V1-01)."
     },
     {
      "id": "V2-07",
      "star": false,
      "loc": "Phòng Lan",
      "title": "Vỉ thuốc và thư",
      "text": "Vỉ Diazepam 5 mg, đơn của BS Đỗ Văn Hiền, vỉ mới mở hôm qua đã mất 3 viên. Thư viết dở: \"Anh Khoa yêu, sau Tết em sẽ rời khỏi ngôi nhà này. Chỉ cần lấy lại được cái phong bì...\"",
      "kind": "Động cơ",
      "gm": "1 viên đêm qua, 2 viên tối nay."
     },
     {
      "id": "V2-08",
      "star": false,
      "loc": "Phòng Hiền",
      "title": "Áo len và lá thư dở",
      "text": "Chiếc áo len cardigan màu kem cỡ lớn treo trên móc, đủ năm cúc sừng, khô ráo, không một vết bẩn. Trên bàn có lá thư viết dở, nét chữ run: \"Quân, chú có lỗi với mẹ con. Chú không mong con tha thứ...\". Lò sưởi nhỏ nguội lạnh, không có tro mới.",
      "kind": "Then chốt",
      "gm": "Hiền có tội với bà Ngân nhưng áo sạch, không đốt gì: không phải hung thủ."
     },
     {
      "id": "V2-10",
      "star": false,
      "loc": "Phòng Diệp",
      "title": "Ảnh và giấy tờ",
      "text": "Ảnh một người đàn ông mặc áo công nhân Thịnh Phát, mặt sau ghi \"Ba — Cầu Đất 1988\". Giấy khai sinh: Nguyễn Ngọc Diệp, cha Nguyễn Văn Bảy, mẹ Tô Thị Hạnh. Sổ tay ghi \"1 9 8 ?\". Đèn pin và đôi găng tay vải để sẵn. Trên lưng ghế vắt một chiếc áo len cardigan màu kem cỡ nhỏ, đủ cúc, khô và sạch.",
      "kind": "Then chốt",
      "gm": "Diệp là con ông Bảy và định mở két, nhưng không liên quan án mạng."
     },
     {
      "id": "V2-11",
      "star": false,
      "loc": "Phòng Tư",
      "title": "Biên nhận",
      "text": "Biên nhận viết tay: \"Nhận bình men lam Chu Đậu, 18 cây vàng, 6/1994.\" Kèm giấy ra viện Bệnh viện Nhi Đồng 1 của bé Mai Văn Bin, mổ tim tháng 7/1994.",
      "kind": "Động cơ",
      "gm": "Bí mật của Tư."
     },
     {
      "id": "V2-12",
      "star": true,
      "loc": "Hành lang tầng 2",
      "title": "Vị trí các phòng",
      "text": "Cửa phòng bà Lan và phòng khách của bác sĩ Hiền đối diện nhau, cách đầu cầu thang phụ ba bước. Sàn gỗ thông cũ, bước lên là kêu cót két. Ngồi trong phòng bà Lan nghe rõ ai đi lại ngoài hành lang.",
      "kind": "Hỗ trợ",
      "gm": "Củng cố lời khai của Lan: Hiền lên lúc 22:48, rồi một người giày ướt lên cầu thang phụ lúc 22:51 đi về phía phòng Quân."
     },
     {
      "id": "V2-14",
      "star": false,
      "loc": "Thư phòng",
      "title": "Phong bì xanh",
      "kind": "Động cơ",
      "text": "Ghi \"1986\". Giấy tờ viết tay của ông Thịnh: đêm 14/3/1986 bác sĩ Hiền say rượu, tiêm cho bà Ngân liều thuốc gấp mười, rồi ký giấy chứng tử ghi nhồi máu cơ tim. Kèm vỏ ống thuốc cũ.",
      "gm": "Bí mật của Hiền. Động cơ mạnh nhưng phong bì vẫn còn trong két."
     }
    ]
   },
   "ballot": {
    "culprit": {
     "label": "Ai là hung thủ?",
     "answer": "NV1"
    },
    "time": {
     "label": "Ông Thịnh chết trước hay sau lúc mất điện 22:50?",
     "options": [
      {
       "id": "before",
       "text": "Trước 22:50"
      },
      {
       "id": "after",
       "text": "Sau 22:50"
      }
     ],
     "answer": "before",
     "scoreText": "Đúng thời điểm (trước 22:50)"
    },
    "motive": {
     "label": "Động cơ của hung thủ là gì?",
     "options": [
      {
       "id": "m1986",
       "text": "Che giấu cái chết của bà Ngân năm 1986"
      },
      {
       "id": "money",
       "text": "Lấy vàng trả nợ, che giấu chữ ký giả trước khi di chúc mới được lập"
      },
      {
       "id": "m1989",
       "text": "Trả thù cho cái chết của công nhân năm 1989"
      },
      {
       "id": "affair",
       "text": "Ngăn bí mật ngoại tình và tiền bạc bị lộ"
      }
     ],
     "answer": "money"
    }
   },
   "scoring": {
    "innocent": {
     "culprit": 3,
     "time": 1,
     "motive": 1
    },
    "missions": {
     "NV1": [
      {
       "type": "notTopVoted",
       "who": "NV1",
       "pts": 5,
       "text": "Quân không bị nhiều phiếu nhất"
      },
      {
       "type": "majority",
       "q": "time",
       "value": "after",
       "pts": 2,
       "text": "Đa số tin ông Thịnh chết sau 22:50"
      },
      {
       "type": "cardHidden",
       "card": "V2-06",
       "pts": 1,
       "text": "Giữ kín được giấy ủy quyền, giấy tập ký và túi vàng"
      }
     ],
     "NV2": [
      {
       "type": "cardHidden",
       "card": "V2-03",
       "pts": 2,
       "text": "Giữ kín được báo cáo thám tử trong phong bì vàng"
      },
      {
       "type": "notTopVoted",
       "who": "NV2",
       "pts": 1,
       "text": "Bà Lan không bị nhiều phiếu nhất"
      }
     ],
     "NV3": [
      {
       "type": "cardHidden",
       "card": "V2-14",
       "pts": 2,
       "text": "Giữ kín được phong bì xanh chuyện năm 1986"
      },
      {
       "type": "notTopVoted",
       "who": "NV3",
       "pts": 1,
       "text": "Bác sĩ Hiền không bị nhiều phiếu nhất"
      }
     ],
     "NV4": [
      {
       "type": "holdsCard",
       "card": "V2-04",
       "pts": 2,
       "text": "Cuối ván đang giữ phong bì nâu"
      },
      {
       "type": "cardHidden",
       "card": "V2-10",
       "pts": 1,
       "text": "Giữ kín được ảnh ba và giấy khai sinh"
      }
     ],
     "NV5": [
      {
       "type": "cardHidden",
       "card": "V2-11",
       "pts": 2,
       "text": "Giữ kín được biên nhận bán bình"
      },
      {
       "type": "notTopVoted",
       "who": "NV1",
       "pts": 1,
       "text": "Cậu Quân không bị nhiều phiếu nhất"
      }
     ]
    }
   },
   "solution": {
    "summary": "Hung thủ là Lương Minh Quân. Ông Thịnh chết lúc khoảng 22:49, ngay trước khi mất điện. Quân vào thư phòng ngay sau khi bác sĩ Hiền rời đi, xin vàng trả nợ không được, sợ bị tố chuyện giả chữ ký, nên dùng tay phải đánh chết cha rồi dựng giờ giả 23:15, tin rằng lúc đó mình sẽ ngồi giữa cả nhà.",
    "chain": [
     [
      "Giờ 23:15 là giả",
      "Quả lắc bị chèn giấy (V1-02), không ai nghe chuông 23:00 (V1-13): ông Thịnh chết trước 23:00. Đèn dầu chưa thắp (V1-03): chết trước 22:50."
     ],
     [
      "Bẫy của người chơi cũ",
      "Giờ giả thường để tạo chứng cớ cho người ngồi trước mặt cả nhà lúc 23:15. Lần này kẻ dựng giờ đã tính sai: 23:05 bà Lan bất ngờ nhờ Quân ra nhà xe. Đừng vì Quân không có chứng cớ lúc 23:15 mà loại Quân."
     ],
     [
      "Quân không chỉ đứng ngoài cửa sổ",
      "Cửa sổ cài trong (V1-10), nhưng bùn đỏ in trên thảm cạnh két (V1-17) và trên cầu thang phụ (V1-09). 22:47 Quân nói lên lầu, nhưng 22:51 mới có tiếng giày ướt lên cầu thang phụ về phía phòng Quân (lời Lan, V2-12); Hiền ngửi thấy thuốc Jet ở góc tủ kính lúc 22:48; Tư thấy vệt bùn ở hành lang lúc 22:52."
     ],
     [
      "Tay trái, tay phải",
      "Vết thương bên phải, Quân đeo đồng hồ tay phải như người thuận tay trái (V2-05). Nhưng xấp giấy tập ký viết tay phải không nhòe mực (V2-06) cho thấy Quân dùng tay phải rất thạo, và đêm ấy hai ngón tay trái của Quân bị bẻ (lời Hiền)."
     ],
     [
      "Xác nhận Quân",
      "Cúc 4 lỗ và sợi dạ nâu trong tay nạn nhân (T-01) khớp áo khoác thiếu cúc của Quân (V2-05). Túi vàng bị lấy khỏi két (V1-01) nằm trong ống ủng phòng Quân (V2-06). Khăn tay dính máu trong chậu (V2-05)."
     ],
     [
      "Động cơ",
      "Nợ Hai Sẹo 60 cây, hạn sáng 25 (V2-06), chữ ký giả sắp bị đưa ra công an, \"14:00 Gọi Cầu Đất\" (V1-06)."
     ]
    ],
    "epilogue": [
     {
      "who": "NV5",
      "say": "Chú Tư. Ba mươi hai năm trung thành, một lần trộm. Chú bán chiếc bình Chu Đậu để cứu đứa cháu bị bệnh tim, rồi đập vỡ chiếc bình giả lúc mười giờ năm mươi lăm. Nhưng trong bản di chúc mới, ông Thịnh để lại năm cây vàng, cho thằng Bin chữa bệnh. Ông chủ đã biết. Và đã tha thứ.",
      "audio": "epi-0",
      "mood": "calm"
     },
     {
      "who": "NV2",
      "say": "Bà Lan. Người tình ở Sài Gòn, bốn mươi cây vàng, và một gói thuốc ngủ trong cốc trà gừng. Bà chỉ muốn chồng ngủ say để lấy lại phong bì vàng. Nhưng khi bà gạt đi, anh Thịnh chắc ngủ rồi, đừng làm phiền, bà đã vô tình giữ cánh cửa thư phòng đóng lại cho kẻ giết người.",
      "audio": "epi-1",
      "mood": "calm"
     },
     {
      "who": "NV3",
      "say": "Bác sĩ Hiền. Năm 1986, say rượu, ông tiêm nhầm liều gấp mười, và bà Ngân không qua khỏi. Đêm ấy ông quỳ xuống van xin người bạn sắp chết, rồi bước ra khỏi thư phòng lúc mười giờ bốn mươi tám, mang theo nỗi sợ, nhưng không mang theo máu.",
      "audio": "HSVIP4-epi-2",
      "mood": "calm"
     },
     {
      "who": "NV4",
      "say": "Cô Diệp. Tên thật là Nguyễn Ngọc Diệp, con gái người công nhân chết năm 1989. Cô vào nhà kẻ thù để tìm một tờ giấy. Nhưng ông Thịnh biết cô là ai từ lâu. Bản di chúc mới để lại cho cô một phần ba tài sản. Để chuộc lỗi.",
      "audio": "HSVIP4-epi-3",
      "mood": "calm"
     },
     {
      "who": "NV1",
      "say": "Và Quân. Mùa hè năm ấy, cha trói tay trái anh vào lưng ghế, và anh học được cách dùng tay phải. Đêm Giáng sinh, tay chân của Hai Sẹo bẻ ngược hai ngón tay trái của anh ở cổng sau. Anh đứng dưới cửa sổ, nhìn thấy túi vàng trong két. Mười phút sau, anh đi đôi giày đầy bùn vào thư phòng, xin cha lần cuối. Chiếc chặn giấy hình con nghê, cầm bằng bàn tay mà cha anh đã dạy. Anh vặn kim tới mười một giờ mười lăm, tin rằng lúc ấy mình sẽ ngồi giữa cả nhà. Nhưng mười một giờ năm phút, bà Lan nhờ anh ra nhà xe.",
      "mood": "slow",
      "audio": "HSVIP4-epi-4"
     }
    ],
    "debrief": [
     "Bạn đã loại Quân ở bước nào? Vì tay trái, hay vì cửa sổ?",
     "Ai nghe thấy tiếng giày ướt mà không nói ra?"
    ]
   }
  }
 }
};
