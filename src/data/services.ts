import type { IconKey } from "@/components/ui/Icon";

export const px = (id: number, w = 1200, h = 750) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export type ServiceSeed = {
  slug: string;
  title: string;
  tagline: string;
  excerpt: string;
  icon: IconKey;
  priceFrom: number;
  priceUnit: string;
  setupFee: number;
  sla: string;
  hero: string;
  highlights: string[];
  intro: string[];
  deliverables: { title: string; detail: string }[];
  process: { step: string; detail: string }[];
  faq: { q: string; a: string }[];
  metrics: { label: string; value: string }[];
  relatedTags: string[];
};

export const serviceSeed: ServiceSeed[] = [
  {
    slug: "dich-vu-payroll",
    title: "Tiền lương & Bảo hiểm (Payroll)",
    tagline: "Chốt bảng lương đúng hẹn · không sai sót · bảo mật tuyệt đối",
    excerpt:
      "Tính lương, kê khai BHXH, chuẩn bị hồ sơ quyết toán thuế TNCN theo quy định mới nhất 2027. Một bảng lương, ba chuyên viên phụ trách: payroll, bảo hiểm và thuế.",
    icon: "payroll",
    priceFrom: 18000,
    priceUnit: "nhân sự / tháng",
    setupFee: 3500000,
    sla: "Chậm nhất ngày 5 hằng tháng, sai sót bồi thường 100% lãi chậm nộp",
    hero: px(6694950, 1400, 900),
    highlights: [
      "Tiếp nhận biến động nhân sự qua form online hoặc kết nối HRIS",
      "Tự động đối chiếu chấm công từ file Excel, máy chấm công, phần mềm",
      "Kê khai BHXH, BHYT, BHTN đúng ngưỡng lương tối thiểu vùng mới",
      "Khấu trừ thuế TNCN theo biểu 5 bậc và giảm trừ 15,5 triệu",
      "Xuất phiếu lương điện tử, file chuyển khoản chuẩn ngân hàng",
      "Lưu trữ hồ sơ 10 năm, mã hoá theo tiêu chuẩn ISO 27001",
    ],
    intro: [
      "Payroll là chuỗi nghiệp vụ dễ sai nhất của phòng nhân sự: một ô Excel công thức sai có thể kéo theo truy thu thuế, phạt chậm nộp và khiếu nại của người lao động. Đặc biệt từ kỳ tính thuế 2026, biểu thuế thu nhập cá nhân rút gọn còn 5 bậc và mức giảm trừ gia cảnh tăng lên 15,5 triệu đồng/tháng, doanh nghiệp phải cập nhật lại toàn bộ công thức tạm tính.",
      "Chị HR vận hành payroll như một quy trình sản xuất có kiểm soát chất lượng: mỗi bảng lương đi qua ba lớp soát xét (chuyên viên tính lương – kiểm tra tuân thủ – trưởng nhóm ký duyệt) trước khi giải ngân. Bạn chỉ cần gửi biến động, chúng tôi trả về bảng lương, phiếu lương và bộ tờ khai.",
      "Với doanh nghiệp 20–500 nhân sự, chi phí thuê ngoài payroll thường chỉ bằng 15–25% chi phí duy trì một vị trí chuyên viên lương toàn thời gian, chưa kể chi phí phần mềm và rủi ro khi người phụ trách nghỉ việc.",
    ],
    deliverables: [
      { title: "Bảng lương tổng hợp", detail: "File chi tiết từng nhân sự: lương, phụ cấp, OT, khấu trừ, thực nhận, mã chi phí theo phòng ban." },
      { title: "Phiếu lương điện tử", detail: "Gửi tự động qua email/Zalo cho từng người lao động, có link tra cứu lịch sử 12 tháng." },
      { title: "Bộ tờ khai BHXH", detail: "Mẫu D02-LT, TK3-TS, danh sách tăng giảm và điều chỉnh tiền lương đóng." },
      { title: "Tờ khai thuế TNCN", detail: "Mẫu 05/KK-TNCN tạm tính tháng/quý, chứng từ khấu trừ thuế điện tử." },
      { title: "Báo cáo chi phí nhân sự", detail: "Dashboard quỹ lương theo phòng ban, biến động nhân sự, tỷ lệ nghỉ việc, OT/ tháng." },
      { title: "Hồ sơ quyết toán cuối năm", detail: "Bảng quyết toán TNCN, danh sách hoàn thuế, dữ liệu in chứng từ lưu nội bộ." },
    ],
    process: [
      { step: "Khảo sát & tiếp nhận dữ liệu", detail: "Rà soát quy chế lương, hợp đồng, thang lương hiện hành; thiết lập danh mục phụ cấp và mã chấm công." },
      { step: "Chạy thử song song 1 kỳ", detail: "Tính lương song song với bộ phận hiện tại để đối chiếu 100% số liệu, hiệu chỉnh trước khi chuyển giao." },
      { step: "Vận hành hằng tháng", detail: "Nhận biến động trước ngày 25, chốt dữ liệu ngày 28, phát lương theo kỳ hẹn, trả lời khiếu nại trong 24 giờ." },
      { step: "Báo cáo & cải tiến", detail: "Họp định kỳ hàng quý, cập nhật văn bản luật mới, tối ưu quy trình và chính sách phúc lợi." },
    ],
    faq: [
      { q: "Nếu tính sai lương, trách nhiệm thuộc về ai?", a: "Hợp đồng ghi rõ: sai sót do Chị HR khiến doanh nghiệp bị phạt hoặc truy thu, chúng tôi bồi thường 100% khoản phạt và lãi chậm nộp, tối đa 12 tháng phí dịch vụ." },
      { q: "Chúng tôi đã có phần mềm HR, có dùng chung được không?", a: "Được. Chúng tôi có connector cho Base, Anphabe, 1Office, HRM nội bộ và cả định dạng Excel tuỳ chỉnh. Nếu không có API, đội triển khai sẽ nhận file theo mẫu hướng dẫn." },
      { q: "Dữ liệu lương được bảo mật thế nào?", a: "Dữ liệu lưu trên máy chủ mã hoá AES-256 tại Việt Nam, nhân sự tiếp cận phải ký cam kết bảo mật, phân quyền theo từng khách hàng và có nhật ký truy cập." },
      { q: "Có làm thêm giờ, thưởng lễ, trợ cấp thôi việc không?", a: "Có. Làm thêm ngày thường trả ít nhất 150%, ngày nghỉ hằng tuần 200%, ngày lễ, Tết 300% theo Điều 98 Bộ luật Lao động; thưởng Tết và trợ cấp thôi việc được tách kỳ và hạch toán dự phòng trước 2 tháng." },
    ],
    metrics: [
      { label: "Bảng lương xử lý mỗi tháng", value: "382+" },
      { label: "Tỷ lệ sai sót trung bình", value: "0,02%" },
      { label: "Doanh nghiệp đang dùng", value: "358" },
    ],
    relatedTags: ["Tiền lương & Bảo hiểm"],
  },
  {
    slug: "quyet-toan-thue-tncn",
    title: "Hỗ trợ quyết toán thuế TNCN",
    tagline: "Chuẩn bị đủ hồ sơ, khớp số liệu trước hạn nộp",
    excerpt:
      "Rà soát thu nhập, người phụ thuộc và số thuế đã khấu trừ cả năm, chuẩn bị bộ hồ sơ quyết toán thuế TNCN để doanh nghiệp kiểm tra, ký và nộp.",
    icon: "shield",
    priceFrom: 100000,
    priceUnit: "nhân sự / kỳ quyết toán",
    setupFee: 0,
    sla: "5–7 ngày kể từ khi nhận đủ dữ liệu",
    hero: px(6693656, 1400, 900),
    highlights: [
      "Rà soát mã số thuế, người phụ thuộc và các khoản giảm trừ",
      "Phân loại người được uỷ quyền và người phải tự quyết toán",
      "Tính lại thuế cả năm theo biểu 5 bậc, chỉ ra số nộp thừa hoặc thiếu",
      "Chuẩn bị tờ khai, bảng kê và dữ liệu chứng từ khấu trừ",
      "Doanh nghiệp kiểm tra, ký và nộp hồ sơ",
    ],
    intro: [
      "Quyết toán thuế TNCN dồn vào ba tháng đầu năm, đúng lúc phòng nhân sự bận thưởng Tết và biến động lao động. Số liệu lại nằm rải rác ở bảng lương, hợp đồng và hồ sơ người phụ thuộc, nên rất dễ sót người hoặc lệch số.",
      "Kỳ tính thuế 2026 áp dụng biểu thuế 5 bậc và mức giảm trừ mới cho cả năm: 15,5 triệu đồng/tháng cho bản thân và 6,2 triệu đồng/tháng cho mỗi người phụ thuộc. Số thuế đã tạm khấu trừ trong năm vì vậy cần được tính lại cho từng người.",
      "Chị HR đối chiếu dữ liệu, tính lại thuế và chuẩn bị hồ sơ kèm danh sách điểm cần xử lý. Doanh nghiệp là bên duyệt số liệu, ký và nộp hồ sơ cho cơ quan thuế.",
    ],
    deliverables: [
      { title: "Bảng tổng hợp thu nhập cả năm", detail: "Thu nhập chịu thuế, khoản miễn thuế, bảo hiểm và giảm trừ của từng người." },
      { title: "Bảng tính lại thuế", detail: "Số thuế phải nộp, đã khấu trừ, còn thiếu hoặc nộp thừa theo từng người." },
      { title: "Danh sách uỷ quyền quyết toán", detail: "Ai quyết toán qua doanh nghiệp, ai phải tự quyết toán, kèm lý do." },
      { title: "Dự thảo tờ khai và bảng kê", detail: "Dữ liệu đã điền sẵn để doanh nghiệp kiểm tra, ký và nộp." },
      { title: "Danh sách điểm cần bổ sung", detail: "Mã số thuế sai, thiếu hồ sơ người phụ thuộc, khoản chi chưa đủ chứng từ." },
    ],
    process: [
      { step: "Nhận dữ liệu", detail: "Bảng lương 12 tháng, danh sách lao động, hồ sơ người phụ thuộc và tờ khai đã nộp trong năm." },
      { step: "Rà soát & phân loại", detail: "Đối chiếu số liệu, tách nhóm uỷ quyền và nhóm tự quyết toán." },
      { step: "Tính lại & đối chiếu", detail: "Tính thuế cả năm, so với số đã khấu trừ, giải thích các khoản chênh lệch." },
      { step: "Bàn giao hồ sơ", detail: "Doanh nghiệp kiểm tra, ký và nộp; chúng tôi giải đáp số liệu trong quá trình nộp." },
    ],
    faq: [
      { q: "Hạn quyết toán thuế TNCN kỳ 2026 là khi nào?", a: "Với doanh nghiệp trả thu nhập, hạn thông thường là 31/3/2027. Cá nhân tự quyết toán có hạn thông thường là 30/4/2027; nếu trùng ngày nghỉ thì chuyển sang ngày làm việc kế tiếp." },
      { q: "Ai là người ký và nộp hồ sơ?", a: "Doanh nghiệp. Chị HR chuẩn bị số liệu và dự thảo hồ sơ, doanh nghiệp kiểm tra, ký và nộp cho cơ quan thuế." },
      { q: "Giá tính như thế nào?", a: "Từ 100.000đ cho mỗi nhân sự trong một kỳ quyết toán. Báo giá chính thức phụ thuộc số nhân sự và tình trạng dữ liệu." },
      { q: "Cần chuẩn bị những gì?", a: "Bảng lương 12 tháng, danh sách lao động kèm mã số thuế, hồ sơ người phụ thuộc và các tờ khai thuế TNCN đã nộp trong năm." },
    ],
    metrics: [
      { label: "Hạn nộp của doanh nghiệp kỳ 2026", value: "31/3/2027" },
      { label: "Thời gian chuẩn bị hồ sơ", value: "5–7 ngày" },
      { label: "Biểu thuế áp dụng", value: "5 bậc" },
    ],
    relatedTags: ["Tiền lương & Bảo hiểm"],
  },
  {
    slug: "tu-van-luat-lao-dong",
    title: "Tư vấn tuân thủ luật lao động",
    tagline: "Rà soát hồ sơ, soạn nội quy, xử lý kỷ luật đúng trình tự",
    excerpt:
      "Kiểm toán tuân thủ 92 điểm, soạn nội quy lao động, thoả ước tập thể, quy trình xử lý kỷ luật và giải quyết tranh chấp, sa thải.",
    icon: "compliance",
    priceFrom: 6500000,
    priceUnit: "gói rà soát",
    setupFee: 0,
    sla: "Trả lời văn bản trong 24 giờ, phản hồi thanh tra trong 4 giờ",
    hero: px(36733329, 1400, 900),
    highlights: [
      "Bộ hồ sơ mẫu: hợp đồng lao động, phụ lục, quyết định, biên bản",
      "Đăng ký nội quy lao động với Sở Nội vụ",
      "Tình huống giả định: đơn phương chấm dứt, truất thi đua, tai nạn lao động",
      "Đào tạo 1 buổi cho quản lý cấp trung về kỹ năng xử lý kỷ luật",
      "Đồng hành khi có thanh tra, khiếu nại hoặc khởi kiện lao động",
    ],
    intro: [
      "Trong tranh chấp lao động, lý do đúng vẫn chưa đủ nếu làm sai trình tự: thiếu biên bản, không mời tổ chức đại diện người lao động, báo trước không đủ ngày. Hồ sơ yếu có thể khiến doanh nghiệp phải bồi thường dù người lao động vi phạm thật.",
      "Dịch vụ tuân thủ của chúng tôi bắt đầu bằng kiểm toán 92 điểm theo danh mục thanh tra, sau đó là kế hoạch khắc phục xếp theo mức rủi ro. Bạn nhận bản đồ hồ sơ, mẫu biểu soạn sẵn và đường dây nóng hỏi – đáp khi tình huống phát sinh.",
    ],
    deliverables: [
      { title: "Báo cáo kiểm toán tuân thủ", detail: "Xếp loại rủi ro đỏ – vàng – xanh kèm điều khoản luật viện dẫn và hạn xử lý." },
      { title: "Bộ mẫu biểu", detail: "Hợp đồng lao động tiếng Việt/Anh, phụ lục, quyết định điều động, biên bản vi phạm, quyết định kỷ luật." },
      { title: "Nội quy lao động & thoả ước tập thể", detail: "Soạn mới hoặc sửa đổi, nộp hồ sơ đăng ký và làm việc với cơ quan quản lý." },
      { title: "Sổ tay xử lý tình huống", detail: "15 tình huống thường gặp kèm luồng thao tác, biểu mẫu và mốc thời gian." },
    ],
    process: [
      { step: "Kiểm tra hồ sơ", detail: "Thu thập danh mục hồ sơ bắt buộc theo ngành và quy mô." },
      { step: "Đánh giá rủi ro", detail: "Phỏng vấn quản lý, đối chiếu thực tế sử dụng lao động và quy định nội bộ." },
      { step: "Thiết kế lại hồ sơ", detail: "Soạn, hiệu đính, trình ban giám đốc phê duyệt." },
      { step: "Tập huấn & đồng hành", detail: "Truyền thông nội bộ, đào tạo quản lý, hỗ trợ giải quyết tình huống phát sinh." },
    ],
    faq: [
      { q: "Doanh nghiệp chưa từng có nội quy lao động thì sao?", a: "Đây là hồ sơ bắt buộc để xử lý kỷ luật. Chúng tôi soạn và nộp đăng ký trong 20 ngày làm việc, kèm kế hoạch phổ biến tới người lao động." },
      { q: "Có tư vấn tình huống gấp ngoài giờ không?", a: "Gói Đồng hành có hotline 24/7 cho tình huống sa thải, tai nạn lao động, đình công tự phát." },
      { q: "Phí tư vấn tính theo giờ hay theo gói?", a: "Theo gói cho việc soạn thảo; các tình huống phát sinh tính theo giờ chuyên gia, đơn giá công khai trong hợp đồng." },
    ],
    metrics: [
      { label: "Bộ hồ sơ đã rà soát", value: "680" },
      { label: "Vụ tranh chấp thắng/hoà giải", value: "94%" },
      { label: "Thời gian phản hồi trung bình", value: "3,5 giờ" },
    ],
    relatedTags: ["Luật lao động"],
  },
  {
    slug: "so-hoa-nhan-su",
    title: "Số hoá hồ sơ & HRIS",
    tagline: "Từ tủ hồ sơ giấy sang dữ liệu số có tìm kiếm trong 30 ngày",
    excerpt:
      "Số hoá hồ sơ nhân sự, triển khai HRIS, ký hợp đồng điện tử, thiết lập tự động hoá chấm công – nghỉ phép – đánh giá.",
    icon: "hris",
    priceFrom: 1500000,
    priceUnit: "hồ sơ / bộ số hoá",
    setupFee: 12000000,
    sla: "Go-live trong 30 ngày cho doanh nghiệp dưới 300 lao động",
    hero: px(577195, 1400, 900),
    highlights: [
      "Scan – OCR – gán metadata, tra cứu hồ sơ theo tên, mã nhân viên, loại giấy tờ",
      "Điền chỉ tiêu dữ liệu, chuẩn hoá danh mục chức danh và thang lương",
      "Tích hợp máy chấm công, nghỉ phép, duyệt đề nghị trên điện thoại",
      "Hợp đồng lao động điện tử có giá trị pháp lý, định danh thời gian thực",
      "Báo cáo tự động cho BHXH, thuế và báo cáo nội bộ hằng tháng",
    ],
    intro: [
      "Hồ sơ giấy khiến phòng nhân sự mất trung bình 6 giờ mỗi tuần chỉ để tìm một quyết định cũ. Khi cần xuất danh sách phục vụ thanh tra, cả team phải thức trắng. Số hoá không đơn thuần là scan ảnh — giá trị nằm ở dữ liệu có cấu trúc và quy trình vận hành quanh nó.",
      "Chúng tôi triển khai theo ba lớp: dữ liệu nền (danh mục, phân quyền), quy trình (chấm công, nghỉ phép, đánh giá, tuyển dụng) và báo cáo (dashboard chi phí, nhân sự, tuân thủ). Doanh nghiệp có thể bắt đầu từ một module rồi mở rộng.",
    ],
    deliverables: [
      { title: "Kho hồ sơ số", detail: "Toàn bộ hồ sơ được scan, OCR, gán mã và liên kết với lý lịch nhân viên." },
      { title: "Quy trình phê duyệt điện tử", detail: "Nghỉ phép, làm thêm giờ, đề nghị tăng ca, xác nhận công tác, duyệt bảng chấm." },
      { title: "Dashboard nhân sự", detail: "Headcount, biến động, tỷ lệ nghỉ việc, OT, chi phí theo phòng ban." },
      { title: "Hướng dẫn vận hành", detail: "Tài liệu + video đào tạo cho quản lý các cấp và nhân viên tự phục vụ." },
    ],
    process: [
      { step: "Thiết kế cấu trúc dữ liệu", detail: "Chuẩn hoá danh mục chức danh, phòng ban, loại giấy tờ, chu kỳ đánh giá." },
      { step: "Số hoá & làm sạch", detail: "Scan, OCR, đối chiếu bản cứng, ký biên bản nghiệm thu từng đợt." },
      { step: "Cấu hình & tích hợp", detail: "Kết nối máy chấm công, phần mềm kế toán, cổng BHXH, chữ ký số." },
      { step: "Go-live & hỗ trợ", detail: "Chạy song song 1 tháng, hỗ trợ người dùng, tối ưu theo phản hồi." },
    ],
    faq: [
      { q: "Hợp đồng lao động điện tử có giá trị như bản giấy?", a: "Có. Từ 01/01/2027, hợp đồng phải ký qua nhà cung cấp eContract đủ điều kiện, có chữ ký số, dấu thời gian của hai bên và được gắn mã ID theo Điều 6 Nghị định 337/2025/NĐ-CP. Chỉ xác nhận bằng mã OTP là chưa đủ." },
      { q: "Chi phí triển khai bao nhiêu?", a: "Từ 12 triệu đồng cho gói 200 người dùng năm đầu (gồm licence, cấu hình, đào tạo), chưa tính phí số hoá hồ sơ." },
      { q: "Dữ liệu nằm ở đâu?", a: "Máy chủ tại Việt Nam, tuân thủ Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15); doanh nghiệp xuất được dữ liệu bất cứ lúc nào." },
    ],
    metrics: [
      { label: "Hồ sơ đã số hoá", value: "410.000" },
      { label: "Giảm thời gian tìm hồ sơ", value: "-88%" },
      { label: "Nhà cung cấp kết nối", value: "9" },
    ],
    relatedTags: ["Công nghệ HR"],
  },
  {
    slug: "thiet-ke-cb-kpi",
    title: "Thiết kế C&B, thang lương & đánh giá",
    tagline: "Quỹ lương minh bạch, thưởng gắn với kết quả đo được",
    excerpt:
      "Khung năng lực, đánh giá công việc, xây dựng thang lương 3P, quy chế thưởng, bộ KPI/OKR cho từng khối phòng ban.",
    icon: "cb",
    priceFrom: 28000000,
    priceUnit: "dự án",
    setupFee: 0,
    sla: "Bàn giao trong 6–8 tuần, bảo hành chỉnh sửa 90 ngày",
    hero: px(16139628, 1400, 900),
    highlights: [
      "Đánh giá giá trị công việc theo phương pháp chấm điểm 4 yếu tố",
      "Thiết kế dải lương theo thị trường, neo vị trí 50–75 phân vị",
      "Quy chế lương 3P: lương cứng theo năng lực, lương theo hiệu suất, phụ cấp",
      "Bộ chỉ tiêu KPI mẫu cho 12 khối chức năng",
      "Chính sách phúc lợi linh hoạt (flexible benefit) theo ngân sách",
    ],
    intro: [
      "Một hệ thống C&B tốt không trả nhiều tiền hơn, mà trả đúng chỗ tạo ra hành vi mong muốn. Ngược lại, khi thang lương xây theo 'ai vào trước thì cao hơn', doanh nghiệp vừa tốn quỹ lương vừa mất người giỏi vì cảm giác bất công.",
      "Dự án của chúng tôi đi theo trình tự: đo giá trị công việc → khảo sát giá thị trường → thiết kế cấu trúc trả lương → xây quy chế thưởng – đánh giá → truyền thông nội bộ. Tỷ lệ nhân viên hiểu đúng quy chế sau dự án thường tăng từ 34% lên trên 85%.",
    ],
    deliverables: [
      { title: "Khung năng lực", detail: "Theo 4 nhóm chức danh: quản lý, chuyên môn, bán hàng, vận hành." },
      { title: "Bảng đánh giá công việc", detail: "Chấm điểm kỹ năng, trách nhiệm, nỗ lực, điều kiện làm việc." },
      { title: "Thang lương & bảng lương", detail: "Đăng ký với cơ quan quản lý khi doanh nghiệp có từ 10 lao động." },
      { title: "Quy chế lương – thưởng – phúc lợi", detail: "Kèm phụ lục tính ví dụ, công thức phân bổ quỹ thưởng." },
      { title: "Bộ KPI & biểu mẫu đánh giá", detail: "Cycle đánh giá quý, họp phản hồi, liên kết kết quả với tăng lương." },
    ],
    process: [
      { step: "Chẩn đoán hiện trạng", detail: "Phân tích quỹ lương 12 tháng, khảo sát hài lòng, phỏng vấn ban lãnh đạo." },
      { step: "Thiết kế", detail: "Xây khung năng lực, đánh giá công việc, mô phỏng tác động ngân sách." },
      { step: "Hiệu chỉnh & phê duyệt", detail: "2 vòng góp ý với hội đồng lương, chốt phương án." },
      { step: "Triển khai & truyền thông", detail: "Hội nghị phổ biến, giải đáp 1-1, theo dõi sau 6 tháng." },
    ],
    faq: [
      { q: "Doanh nghiệp nhỏ dưới 50 người có cần thang lương?", a: "Có. Mọi người sử dụng lao động đều phải xây dựng thang lương, bảng lương và công bố công khai tại nơi làm việc trước khi thực hiện (Điều 93 Bộ luật Lao động). Luật không yêu cầu đăng ký với cơ quan nhà nước." },
      { q: "Có khảo sát lương thị trường không?", a: "Có. Chúng tôi dùng bộ dữ liệu lương của 358 doanh nghiệp đang sử dụng dịch vụ và báo cáo quý của các nền tảng tuyển dụng." },
      { q: "KPI hay OKR?", a: "Chúng tôi tư vấn mô hình lai: OKR cho cấp công ty và khối sáng tạo, KPI cho khối vận hành – bán hàng có chỉ tiêu đo được." },
    ],
    metrics: [
      { label: "Hệ thống C&B đã thiết kế", value: "126" },
      { label: "Nghỉ việc tự nguyện giảm", value: "-23%" },
      { label: "Hiệu suất đầu tư quỹ lương", value: "+18%" },
    ],
    relatedTags: ["Quản trị nhân sự", "Tiền lương & Bảo hiểm"],
  },
  {
    slug: "dao-tao-nhan-su",
    title: "Đào tạo & phát triển đội ngũ",
    tagline: "Chương trình ngắn, công cụ mang về dùng ngay",
    excerpt:
      "Đào tạo quản lý cấp trung, kỹ năng phỏng vấn cho quản lý tuyển dụng, truyền thông chính sách và lộ trình kế nhiệm.",
    icon: "training",
    priceFrom: 8500000,
    priceUnit: "khoá 1 ngày",
    setupFee: 0,
    sla: "Khảo sát sau đào tạo và báo cáo đo lường mức thay đổi hành vi",
    hero: px(7845062, 1400, 900),
    highlights: [
      "6 chương trình chuẩn, thiết kế riêng theo ngành của bạn",
      "Học viên làm việc nhóm trên tình huống thật của doanh nghiệp",
      "Bộ công cụ sau khoá học: biểu mẫu, checklist, script phỏng vấn",
      "Đo lường 3 cấp độ: phản hồi, kiến thức, hành vi tại công việc",
      "Cấp chứng nhận nội bộ và hồ sơ năng lực cho học viên",
    ],
    intro: [
      "Người quản lý mới thường được bổ nhiệm vì chuyên môn giỏi, rồi thất bại vì thiếu kỹ năng dẫn dắt: phản hồi, giao việc, giữ người. Đào tạo ngắn hạn đúng điểm đau là khoản đầu tư sinh lời nhanh nhất trong ngân sách nhân sự.",
      "Mỗi khoá của chúng tôi gồm 30% lý thuyết, 70% thực hành trên ca thực tế do chính doanh nghiệp cung cấp, kèm cam kết hành vi 30 ngày sau đào tạo.",
    ],
    deliverables: [
      { title: "Tài liệu & bộ công cụ", detail: "Slide, workbook, biểu mẫu, checklist dành riêng cho doanh nghiệp." },
      { title: "Video đào tạo lại", detail: "Record khoá học, cắt thành 8–10 clip ngắn cho nhân viên mới." },
      { title: "Báo cáo đo lường", detail: "Điểm trước – sau, danh sách cam kết hành vi, khuyến nghị cho cấp trên." },
      { title: "Lộ trình kế nhiệm", detail: "Ma trận 9 ô cho nhân sự nguồn, chương trình phát triển cá nhân (IDP)." },
    ],
    process: [
      { step: "Khảo sát nhu cầu", detail: "Phỏng vấn 5–8 quản lý, phân tích dữ liệu nghỉ việc và đánh giá." },
      { step: "Thiết kế chương trình", detail: "Chọn module, xây tình huống, thiết kế bài kiểm tra." },
      { step: "Đào tạo", detail: "Học trực tiếp hoặc online, tối đa 25 học viên/lớp." },
      { step: "Theo sát sau đào tạo", detail: "Buổi coaching nhóm sau 30 và 90 ngày." },
    ],
    faq: [
      { q: "Có đào tạo online không?", a: "Có, các lớp trực tuyến 3 buổi × 2,5 giờ, có phòng breakout và bài kiểm tra cuối khoá." },
      { q: "Giảng viên là ai?", a: "Cố vấn cấp cao của Chị HR, giám đốc nhân sự từng quản lý đội ngũ 500–3.000 người." },
      { q: "Học bao nhiêu người là tối ưu?", a: "Từ 12 đến 25 người để đảm bảo chất lượng thảo luận tình huống." },
    ],
    metrics: [
      { label: "Khoá đào tạo/năm", value: "145" },
      { label: "Điểm hài lòng trung bình", value: "4,7/5" },
      { label: "Học viên áp dụng sau 90 ngày", value: "82%" },
    ],
    relatedTags: ["Quản trị nhân sự", "Văn hóa doanh nghiệp"],
  },
  {
    slug: "hr-as-a-service",
    title: "HR-as-a-Service (Bộ phận nhân sự ảo)",
    tagline: "Một phòng nhân sự đầy đủ chức năng, chi phí bằng 1 nhân viên",
    excerpt:
      "Trọn gói vận hành nhân sự: lương thưởng, bảo hiểm, hồ sơ, quan hệ lao động, báo cáo. Bạn giữ quyền quyết định, chúng tôi làm phần việc.",
    icon: "virtual",
    priceFrom: 9500000,
    priceUnit: "tháng, dưới 50 nhân sự",
    setupFee: 0,
    sla: "Một đầu mối phụ trách, phản hồi yêu cầu trong 4 giờ làm việc",
    hero: px(36765734, 1400, 900),
    highlights: [
      "Đội phụ trách 3 vai: HRBP, payroll, C&B – bảo hiểm",
      "Sổ tay vận hành riêng cho doanh nghiệp của bạn",
      "Báo cáo tháng theo định dạng ban giám đốc yêu cầu",
      "Đại diện làm việc với cơ quan BHXH, lao động, thuế khi được uỷ quyền",
      "Chi phí cố định, không phát sinh khi tuyển mới hay tăng ca",
    ],
    intro: [
      "Doanh nghiệp 30–150 nhân sự thường ở thế khó: thuê một HR Manager lương 25–35 triệu/tháng thì không đủ làm hết việc, còn thuê hai bạn trẻ thì thiếu chiều sâu chuyên môn và rủi ro nghỉ việc cao.",
      "HR-as-a-Service giải quyết bằng mô hình đội nhóm: bạn trả chi phí tương đương một nhân viên toàn thời gian nhưng nhận được năng lực của cả một đội chuyên môn, có quy trình thay thế lẫn nhau và không đứt gãy khi một người nghỉ.",
    ],
    deliverables: [
      { title: "Sổ tay vận hành nhân sự", detail: "Ai làm gì, hạn nào, biểu mẫu nào, phê duyệt ở đâu." },
      { title: "Chu kỳ việc làm tháng", detail: "Chốt công, tính lương, báo tăng giảm BHXH, theo dõi thử việc, đánh giá." },
      { title: "HRBP đồng hành", detail: "Dự cuộc họp giao ban, tư vấn quyết định nhân sự cho giám đốc." },
      { title: "Báo cáo & cảnh báo tuân thủ", detail: "Hợp đồng sắp hết hạn, giấy phép sức khoẻ, thời hạn đăng ký nội quy." },
    ],
    process: [
      { step: "Chẩn đoán 5 ngày", detail: "Kiểm tra hồ sơ hiện hữu, lập danh sách việc tồn đọng." },
      { step: "Chuyển giao", detail: "Nhận quyền truy cập hệ thống, chuẩn hoá biểu mẫu, công bố đầu mối." },
      { step: "Vận hành", detail: "Thực hiện chu kỳ tháng, họp giao ban 2 tuần/lần." },
      { step: "Tối ưu", detail: "Đề xuất cải tiến chính sách, tự động hoá, rà soát quỹ lương hằng quý." },
    ],
    faq: [
      { q: "Khác gì so với dịch vụ payroll?", a: "Payroll chỉ là tính lương và bảo hiểm. HR-as-a-Service bao trùm cả hồ sơ, quan hệ lao động, chính sách và báo cáo quản trị." },
      { q: "Chúng tôi có phải bỏ bộ phận nhân sự hiện tại?", a: "Không bắt buộc. Nhiều khách hàng giữ 1 nhân sự hành chính tại chỗ và dùng chúng tôi cho phần chuyên môn." },
      { q: "Quy mô tối thiểu?", a: "Từ 15 lao động. Dưới quy mô này, gói HR-on-demand (trả lời theo giờ) phù hợp hơn về chi phí." },
    ],
    metrics: [
      { label: "Doanh nghiệp đang dùng", value: "96" },
      { label: "Thời gian tiết kiệm mỗi tháng", value: "120 giờ" },
      { label: "Mức độ hài lòng", value: "94%" },
    ],
    relatedTags: ["Quản trị nhân sự", "Công nghệ HR"],
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    for: "Doanh nghiệp mới · 10–20 nhân sự",
    price: 3500000,
    period: "/ tháng",
    highlight: false,
    summary: "Đủ bộ nghiệp vụ lương – bảo hiểm – hồ sơ cho công ty đang hình thành phòng nhân sự.",
    features: [
      "Payroll tối đa 20 nhân sự",
      "Kê khai BHXH, BHYT, BHTN hằng tháng",
      "Quản lý hợp đồng & hồ sơ nhân sự số",
      "Tờ khai thuế TNCN + chứng từ khấu trừ",
      "Tư vấn luật không giới hạn qua email",
      "Báo cáo quỹ lương hằng tháng",
    ],
    extras: "Thiết lập ban đầu 3.500.000đ",
  },
  {
    name: "Growth",
    for: "Doanh nghiệp tăng tốc · 21–120 nhân sự",
    price: 8900000,
    period: "/ tháng",
    highlight: true,
    summary: "Phòng nhân sự ảo đầy đủ chức năng, có HRBP đồng hành cùng ban giám đốc.",
    features: [
      "Toàn bộ hạng mục gói Starter",
      "HRBP dự họp giao ban 2 tuần/lần",
      "Chuẩn bị hồ sơ quyết toán thuế TNCN cuối năm",
      "Số hoá hồ sơ + HRIS bản quyền",
      "Soạn nội quy, quy chế, thang lương",
      "Đào tạo quản lý cấp trung 1 khoá/năm",
      "Hỗ trợ khi có thanh tra lao động",
    ],
    extras: "Miễn phí thiết lập · Giảm 20% từ năm thứ 2",
  },
  {
    name: "Enterprise",
    for: "Từ 121 nhân sự · đa chi nhánh",
    price: 0,
    period: "báo giá riêng",
    highlight: false,
    summary: "Đội chuyên trách riêng, tích hợp sâu hệ thống ERP và báo cáo quản trị theo yêu cầu.",
    features: [
      "Payroll không giới hạn, đa kỳ, đa vùng lương",
      "Chuyên viên thường trú tại doanh nghiệp",
      "Tích hợp ERP/SAP, BI dashboard riêng",
      "Thiết kế C&B, khung năng lực, lộ trình kế nhiệm",
      "Pháp lý lao động quốc tế & lao động nước ngoài",
      "Cam kết SLA và điều khoản bồi thường riêng",
    ],
    extras: "Khảo sát và đề xuất trong 7 ngày",
  },
];

export const comparisonRows = [
  { label: "Tính lương & phiếu lương", starter: true, growth: true, enterprise: true },
  { label: "Kê khai BHXH, BHTN, BHYT", starter: true, growth: true, enterprise: true },
  { label: "Hồ sơ quyết toán thuế TNCN", starter: true, growth: true, enterprise: true },
  { label: "HRBP đồng hành quản trị", starter: false, growth: true, enterprise: true },
  { label: "Số hoá hồ sơ & HRIS", starter: "gói cơ bản", growth: true, enterprise: true },
  { label: "Đào tạo quản lý", starter: false, growth: "1 khoá/năm", enterprise: true },
  { label: "Chuyên viên thường trú", starter: false, growth: false, enterprise: true },
];

export const processSteps = [
  {
    no: "01",
    title: "Lắng nghe & khảo sát",
    detail: "Buổi hội ý 60 phút với người phụ trách nhân sự và quản lý trực tiếp để hiểu áp lực thật: quỹ lương, tỷ lệ nghỉ việc, hồ sơ tồn đọng.",
    duration: "1 ngày",
  },
  {
    no: "02",
    title: "Chẩn đoán & đề xuất",
    detail: "Bảng đánh giá hiện trạng theo 92 điểm tuân thủ, mô phỏng chi phí khi thuê ngoài, đề xuất phạm vi và lộ trình chuyển giao.",
    duration: "3 ngày",
  },
  {
    no: "03",
    title: "Thiết lập & chạy thử",
    detail: "Chuẩn hoá dữ liệu, thiết lập kỳ lương, chạy song song một kỳ để đối chiếu 100% số liệu trước khi bàn giao.",
    duration: "1–2 tuần",
  },
  {
    no: "04",
    title: "Vận hành chính thức",
    detail: "Đầu mối phụ trách gửi thông báo định kỳ, phản hồi khiếu nại trong 24 giờ, họp giao ban theo chu kỳ đã thống nhất.",
    duration: "Liên tục",
  },
  {
    no: "05",
    title: "Tối ưu mỗi quý",
    detail: "Báo cáo phân tích biến động, cảnh báo thay đổi chính sách, đề xuất cải tiến chính sách phúc lợi và quy trình.",
    duration: "Hằng quý",
  },
];

export const stats = [
  { value: 358, suffix: "", label: "Doanh nghiệp đang sử dụng dịch vụ", note: "Khách hàng tại 18 tỉnh thành" },
  { value: 382, suffix: "+", label: "Bảng lương xử lý hằng tháng", note: "Độ chính xác 99,98%" },
  { value: 15, suffix: " năm", label: "Kinh nghiệm tư vấn nhân sự", note: "Thành lập từ năm 2011" },
];

export const testimonials = [
  {
    quote:
      "Trước đây mỗi kỳ lương cả phòng thức tới 2h sáng. Từ khi chuyển sang Chị HR, ngày 28 có bảng chốt, ngày 5 tiền vào tài khoản, tôi gần như không phải xử lý khiếu nại lương nữa.",
    name: "Nguyễn Thu Hà",
    role: "Giám đốc Điều hành",
    company: "Chuỗi bán hàng 140 nhân sự, TP.HCM",
  },
  {
    quote:
      "Điều tôi đánh giá cao là họ báo trước rủi ro. Tháng 12 năm ngoái đội payroll nhắc chúng tôi điều chỉnh mức đóng theo lương tối thiểu vùng mới, nếu chậm là bị truy thu cả năm.",
    name: "Lê Minh Châu",
    role: "Kế toán trưởng",
    company: "Logistics 320 nhân sự, Hải Phòng",
  },
  {
    quote:
      "Hồ sơ lao động của công ty trước đây nằm trong 9 tủ giấy. Sau 5 tuần số hoá, tôi tra cứu quyết định kỷ luật 4 năm trước trong 30 giây ngay trước buổi làm việc với thanh tra.",
    name: "Phạm Đức Thành",
    role: "Phó Giám đốc Pháp chế",
    company: "Tập đoàn bán lẻ, Hà Nội",
  },
];

export const siteFaqs = [
  {
    q: "Chúng tôi có phải chuyển lao động sang Chị HR không?",
    a: "Không. Với dịch vụ payroll và HR-as-a-Service, quan hệ lao động vẫn thuộc doanh nghiệp của bạn; chúng tôi chỉ thực hiện nghiệp vụ theo uỷ quyền.",
  },
  {
    q: "Làm sao để chuyển giao mà không gián đoạn kỳ lương?",
    a: "Chúng tôi chạy song song một kỳ lương: bộ phận hiện tại vẫn tính, đội Chị HR tính độc lập rồi đối chiếu từng dòng. Chỉ khi chênh lệch bằng 0 mới chuyển giao chính thức.",
  },
  {
    q: "Chi phí có phát sinh khi tăng nhân sự đột biến không?",
    a: "Phí theo bậc nhân sự, cập nhật theo quý. Doanh nghiệp được tăng tối đa 15% headcount trong kỳ mà không điều chỉnh phí, phần vượt tính theo đơn giá bậc kế tiếp.",
  },
  {
    q: "Dữ liệu nhân sự của chúng tôi được xử lý thế nào khi chấm dứt hợp đồng?",
    a: "Toàn bộ dữ liệu xuất bàn giao dưới định dạng chuẩn trong 10 ngày làm việc, sau đó chúng tôi xoá khỏi hệ thống và cấp biên bản xoá dữ liệu theo Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15).",
  },
  {
    q: "Có hỗ trợ doanh nghiệp FDI và hồ sơ song ngữ không?",
    a: "Có. 28% khách hàng của chúng tôi là doanh nghiệp FDI. Hồ sơ, hợp đồng, phiếu lương được phát hành song ngữ Việt – Anh và tư vấn lao động nước ngoài, giấy phép lao động.",
  },
  {
    q: "Nếu xảy ra tranh chấp lao động, ai đại diện doanh nghiệp?",
    a: "Đội pháp lý chuẩn bị hồ sơ, tham gia hoà giải và phối hợp với luật sư của doanh nghiệp tại phiên toà. Gói Growth trở lên được hỗ trợ không tính thêm phí soạn thảo.",
  },
];
