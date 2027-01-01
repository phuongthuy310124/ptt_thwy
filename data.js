const starShapes = {
  heart: [[0.5,0.22],[0.42,0.16],[0.34,0.2],[0.35,0.3],[0.42,0.38],[0.5,0.45],[0.58,0.38],[0.65,0.3],[0.66,0.2],[0.58,0.16]],
  star: [[0.5,0.14],[0.54,0.24],[0.65,0.24],[0.56,0.31],[0.6,0.42],[0.5,0.35],[0.4,0.42],[0.44,0.31],[0.35,0.24],[0.46,0.24]],
  crown: [[0.34,0.36],[0.32,0.2],[0.41,0.28],[0.5,0.16],[0.59,0.28],[0.68,0.2],[0.66,0.36]],
  dipper: [[0.3,0.25],[0.38,0.24],[0.45,0.27],[0.52,0.3],[0.53,0.39],[0.64,0.39],[0.65,0.3]]
};

const shopItems = [
  { id: 'bg_default', type: 'bg', name: '🌌 Đêm Đen Cổ Điển', desc: 'Bầu trời đêm nguyên bản', price: 0, val: 'radial-gradient(circle at 75% 20%, #1e293b 0%, #0f172a 45%, #05070c 100%)' },
  { id: 'bg_aurora', type: 'bg', name: '💚 Cực Quang Xanh', desc: 'Ánh sáng xanh lục huyền ảo phương Bắc', price: 30, val: 'radial-gradient(circle at 75% 20%, #065f46 0%, #0f172a 50%, #030712 100%)' },
  { id: 'bg_nebula', type: 'bg', name: '💜 Tinh Vân Tím Mộng Mơ', desc: 'Không gian thiên hà tím sâu lắng', price: 50, val: 'radial-gradient(circle at 75% 20%, #581c87 0%, #1e1b4b 50%, #05070c 100%)' },
  { id: 'bg_blood', type: 'bg', name: '❤️ Trăng Máu Huyền Bí', desc: 'Sắc đỏ trầm cực ngầu', price: 80, val: 'radial-gradient(circle at 75% 20%, #7f1d1d 0%, #1f1218 50%, #05070c 100%)' },
  { id: 'brush_rainbow', type: 'brush', name: '🌈 Bút Vẽ Cầu Vồng', desc: 'Vuốt tay tạo dải bụi sao 7 sắc màu', price: 40, val: 'rainbow' },
  { id: 'brush_gold', type: 'brush', name: '👑 Bút Vẽ Hoàng Kim', desc: 'Bụi sao vàng rực rỡ sang trọng', price: 60, val: 'gold' },
  { id: 'show_fireworks', type: 'show', name: '🎇 Đại Tiệc Pháo Hoa Thiên Hà', desc: 'Trình diễn 12 đợt pháo hoa rực rỡ trên trời', price: 45, val: 'fireworks' },
  { id: 'show_meteor', type: 'show', name: '☄️ Cơn Bão Sao Băng Cực Quang', desc: 'Mưa 25 ngôi sao băng đa sắc rơi mãn nhãn', price: 55, val: 'meteor' }
];

const replies = {
  greet: [
    "“Xin chào người anh em! Tín hiệu kết nối với vũ trụ đã thông suốt 100% 🛸”",
    "“Hello! Bầu trời đêm nay đang mở cửa đón bạn, thử mấy trò chơi ở góc trên chưa? ✨”"
  ],
  happy: [
    "“Năng lượng tích cực này vừa thắp sáng cả một góc trời đêm rồi. Giữ mãi nhé!”",
    "“Tuyệt vời quá, ngôi sao sáng nhất đêm nay dành để ăn mừng chuyện vui của bạn ✨”",
    "“Cười tươi thế này thì vận may sắp gõ cửa liên tục rồi đây 😄”"
  ],
  sad: [
    "“Hôm nay mệt rồi, cứ để bầu trời đêm giữ hộ nỗi buồn này nhé. Nghỉ ngơi chút đi.”",
    "“Không sao cả nếu mọi thứ chưa như ý. Bạn đã cố gắng rất nhiều rồi.”"
  ],
  school: [
    "“Áp lực bài vở điểm số đúng là mệt thật, nhưng điểm số không quyết định toàn bộ giá trị của bạn đâu 📚”",
    "“Nghỉ 15 phút nghe nhạc chill ở đây cho nhẹ đầu rồi chiến tiếp!”"
  ],
  love: [
    "“Chuyện tình cảm tuổi học trò lúc nào cũng rung rinh khó đoán nhỉ... Cứ chân thành và giữ nụ cười nhé 💌”",
    "“Bạn vẫn là một ngôi sao rất đặc biệt trên bầu trời riêng của mình ✨”"
  ],
  troll: [
    "“Cảnh báo: Bầu trời đêm vừa từ chối tiếp nhận thông điệp hơi bị mất vệ sinh này 🚀”",
    "“Vũ trụ cạn lời với bạn luôn á... Thả cái gì thơ mộng hơn đi bạn ơi 😂”",
    "“Tín hiệu quá mặn! Đề nghị bạn uống thêm nước lọc trước khi tâm sự tiếp 🤣”"
  ],
  gibberish: [
    "“Bạn đang gõ mật mã người ngoài hành tinh hay mèo vừa đi ngang qua bàn phím vậy? 🛸”",
    "“Vũ trụ cố gắng dịch dòng tín hiệu này nhưng... bó tay toàn tập 😅”"
  ]
};

const fortunes = [
  "🌟 QUẺ ĐẠI CÁT: Ngày mai nhân phẩm bùng nổ, làm gì cũng trôi chảy, dễ được bao ăn vặt!",
  "🍀 QUẺ MAY MẮN: Sắp có tin vui bất ngờ hoặc điểm số cao hơn mong đợi.",
  "☕ QUẺ BÌNH YÊN: Một ngày nhẹ nhàng không sóng gió, thích hợp để nghe nhạc và chill.",
  "⚡ QUẺ THỬ THÁCH: Cẩn thận đi học muộn hoặc quên đồ ở nhà nhé, kiểm tra kỹ cặp sách!",
  "🎭 QUẺ TẤU HÀI: Ngày mai bạn sẽ là cây hài của cả lớp, cười đau bụng từ sáng tới chiều."
];
