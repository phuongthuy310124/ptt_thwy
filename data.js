const shopItems = [
  { id: 'bg_default', type: 'bg', name: '🌌 Đêm Đen Cổ Điển', desc: 'Bầu trời đêm nguyên bản', price: 0, val: 'radial-gradient(circle at 75% 20%, #1e293b 0%, #0f172a 45%, #05070c 100%)' },
  { id: 'bg_aurora', type: 'bg', name: '💚 Cực Quang Xanh', desc: 'Ánh sáng xanh lục huyền ảo phương Bắc', price: 30, val: 'radial-gradient(circle at 75% 20%, #065f46 0%, #0f172a 50%, #030712 100%)' },
  { id: 'bg_nebula', type: 'bg', name: '💜 Tinh Vân Tím Mộng Mơ', desc: 'Không gian thiên hà tím sâu lắng', price: 50, val: 'radial-gradient(circle at 75% 20%, #581c87 0%, #1e1b4b 50%, #05070c 100%)' },
  { id: 'bg_blood', type: 'bg', name: '❤️ Trăng Máu Huyền Bí', desc: 'Sắc đỏ trầm cực ngầu', price: 80, val: 'radial-gradient(circle at 75% 20%, #7f1d1d 0%, #1f1218 50%, #05070c 100%)' },
  { id: 'brush_rainbow', type: 'brush', name: '🌈 Bút Vẽ Cầu Vồng', desc: 'Vuốt tay tạo dải bụi sao 7 sắc màu', price: 40, val: 'rainbow' },
  { id: 'brush_gold', type: 'brush', name: '👑 Bút Vẽ Hoàng Kim', desc: 'Bụi sao vàng rực rỡ sang trọng', price: 60, val: 'gold' }
];

const replies = {
  happy: [
    "“Năng lượng tích cực này vừa thắp sáng cả một góc trời đêm rồi. Giữ mãi nhé!”",
    "“Tuyệt vời quá, ngôi sao sáng nhất đêm nay dành để ăn mừng chuyện vui của bạn ✨”",
    "“Vibe hôm nay đỉnh thật sự, chúc niềm vui này kéo dài sang cả tuần sau luôn!”"
  ],
  sad: [
    "“Hôm nay mệt rồi, cứ để bầu trời đêm giữ hộ nỗi buồn này nhé. Nghỉ ngơi chút đi.”",
    "“Không sao cả nếu mọi thứ chưa như ý. Bạn đã cố gắng rất nhiều rồi, đừng tự trách mình.”",
    "“Mây đen rồi cũng tan thôi, ngủ một giấc thật sâu rồi mai mình làm lại nhé 🌙”"
  ],
  school: [
    "“Áp lực bài vở điểm số đúng là mệt thật, nhưng điểm số không quyết định toàn bộ giá trị của bạn đâu. Cố từng chút một nhé 📚”",
    "“Học hành căng thẳng thì nghỉ 15 phút nghe tiếng mưa rơi ở đây cho nhẹ đầu rồi chiến tiếp!”"
  ],
  love: [
    "“Chuyện tình cảm tuổi học trò lúc nào cũng rung rinh khó đoán nhỉ... Cứ chân thành và giữ nụ cười nhé 💌”",
    "“Dù người ta có để ý hay chưa, thì bạn vẫn là một ngôi sao rất đặc biệt trên bầu trời riêng của mình ✨”"
  ],
  troll: [
    "“Cảnh báo: Bầu trời đêm vừa từ chối tiếp nhận thông điệp hơi bị mất vệ sinh này 🚀”",
    "“Vũ trụ cạn lời với bạn luôn á... Thả cái gì thơ mộng hơn đi bạn ơi 😂”",
    "“Ngôi sao vừa nghe xong câu này liền tụt huyết áp rơi xuống biển luôn rồi 🌠”",
    "“Tín hiệu quá mặn! Đề nghị bạn uống thêm nước lọc trước khi tâm sự tiếp 🤣”"
  ],
  gibberish: [
    "“Bạn đang gõ mật mã người ngoài hành tinh hay mèo vừa đi ngang qua bàn phím vậy? 🛸”",
    "“Vũ trụ đã cố gắng dịch dòng tín hiệu bí ẩn này nhưng... bó tay toàn tập 😅”"
  ]
};

const fortunes = [
  "🌟 QUẺ ĐẠI CÁT: Ngày mai nhân phẩm bùng nổ, làm gì cũng trôi chảy, dễ được bao ăn vặt!",
  "🍀 QUẺ MAY MẮN: Sắp có tin vui bất ngờ hoặc điểm số cao hơn mong đợi.",
  "☕ QUẺ BÌNH YÊN: Một ngày nhẹ nhàng không sóng gió, thích hợp để nghe nhạc và chill.",
  "⚡ QUẺ THỬ THÁCH: Cẩn thận đi học muộn hoặc quên đồ ở nhà nhé, kiểm tra kỹ cặp sách!",
  "🎭 QUẺ TẤU HÀI: Ngày mai bạn sẽ là cây hài của cả lớp, cười đau bụng từ sáng tới chiều."
];
