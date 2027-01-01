import { px } from "@/data/services";

export type CategorySeed = {
  slug: string;
  name: string;
  description: string;
  accent: string;
};

export const categorySeed: CategorySeed[] = [
  { slug: "luat-lao-dong", name: "Luật lao động", description: "Văn bản mới, án lệ, quy trình xử lý tình huống và checklist tuân thủ cho doanh nghiệp Việt.", accent: "forest" },
  { slug: "tien-luong-bao-hiem", name: "Tiền lương & Bảo hiểm", description: "Payroll, thuế thu nhập cá nhân, BHXH – BHYT – BHTN, thang lương và phúc lợi.", accent: "brass" },
  { slug: "tuyen-dung", name: "Tuyển dụng", description: "Nguồn ứng viên, kỹ thuật phỏng vấn, thương lượng lương và onboarding.", accent: "jade" },
  { slug: "quan-tri-nhan-su", name: "Quản trị nhân sự", description: "Đánh giá hiệu suất, khung năng lực, lộ trình kế nhiệm và vận hành phòng nhân sự.", accent: "clay" },
  { slug: "cong-nghe-hr", name: "Công nghệ HR", description: "HRIS, hợp đồng điện tử, tự động hoá chấm công và dữ liệu nhân sự.", accent: "forest" },
  { slug: "van-hoa-doanh-nghiep", name: "Văn hoá doanh nghiệp", description: "Giữ chân người giỏi, truyền thông chính sách, trải nghiệm nhân viên.", accent: "jade" },
];

export type PostSeed = {
  slug: string;
  title: string;
  dek: string;
  excerpt: string;
  content: string;
  coverUrl: string;
  coverCredit: string;
  category: string;
  author: string;
  authorRole: string;
  authorNote: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  featured?: boolean;
  pinned?: boolean;
};

export const postSeed: PostSeed[] = [
  {
    slug: "noi-dung-hop-dong-lao-dong-tu-01-03-2027",
    title: "10 nội dung chủ yếu của hợp đồng lao động từ 01/3/2027: điểm mới và cách ghi",
    dek: "Danh sách 10 nội dung giữ nguyên, nhưng cách ghi giấy tờ của người lao động thay đổi. Hợp đồng đang có hiệu lực không phải ký lại.",
    excerpt:
      "Thông tư 37/2026/TT-BNV có hiệu lực từ 01/3/2027. Bài viết nêu cách ghi từng nội dung chủ yếu của hợp đồng lao động, việc dùng số định danh cá nhân, cách xử lý hợp đồng đã ký và hai ngày nghỉ lễ mới.",
    coverUrl: px(5668858, 1200, 760),
    coverCredit: "Pexels",
    category: "luat-lao-dong",
    author: "Chị HR",
    authorRole: "Cố vấn pháp chế lao động",
    authorNote: "Theo dõi văn bản mới và rà soát hồ sơ lao động cho doanh nghiệp.",
    tags: ["hợp đồng lao động", "Thông tư 37/2026", "Bộ luật Lao động"],
    publishedAt: "2027-01-02T08:00:00+07:00",
    readingMinutes: 6,
    content: `Từ ngày **01/3/2027**, [Thông tư 37/2026/TT-BNV](/van-ban-luat#tt-37-2026-bnv) sửa cách ghi một số thông tin trong hợp đồng lao động. Danh sách 10 nội dung chủ yếu tại [khoản 1 Điều 21 Bộ luật Lao động](/van-ban-luat#bo-luat-lao-dong-2019) vẫn giữ nguyên. Việc của phòng nhân sự là cập nhật mẫu hợp đồng, không phải ký lại toàn bộ.

## Ba thay đổi từ 01/3/2027

| Nội dung | Trước 01/3/2027 | Từ 01/3/2027 |
| --- | --- | --- |
| Giấy tờ của người lao động | Số thẻ Căn cước công dân, Chứng minh nhân dân hoặc hộ chiếu | **Số định danh cá nhân** hoặc số hộ chiếu |
| Tên, địa chỉ hộ kinh doanh | Chưa quy định riêng | Ghi theo Giấy chứng nhận đăng ký hộ kinh doanh |
| Số điện thoại, email của hai bên | Ghi nếu có | Không còn trong danh sách thông tin phải ghi |

Với lao động nước ngoài, hợp đồng ghi số giấy phép lao động. Cụm "văn bản xác nhận không thuộc diện cấp giấy phép lao động" không còn trong quy định mới (khoản 3 Điều 1 Thông tư 37/2026/TT-BNV).

Số điện thoại và email không bắt buộc nhưng vẫn nên ghi để liên lạc và gửi thông báo.

## 10 nội dung chủ yếu và cách ghi

Cách ghi dưới đây theo Điều 3 [Thông tư 10/2020/TT-BLĐTBXH](/van-ban-luat#tt-10-2020), đã cập nhật phần sửa đổi.

**1. Thông tin người sử dụng lao động.** Tên và địa chỉ lấy đúng theo giấy chứng nhận đăng ký doanh nghiệp, giấy chứng nhận đăng ký đầu tư hoặc quyết định thành lập. Ghi thêm họ tên, chức danh người ký. Người ký phải là người đại diện theo pháp luật hoặc người được uỷ quyền.

**2. Thông tin người lao động.** Họ tên, ngày tháng năm sinh, giới tính, nơi cư trú, số định danh cá nhân hoặc số hộ chiếu. Người chưa đủ 15 tuổi phải có thêm thông tin của người đại diện theo pháp luật.

**3. Công việc và địa điểm làm việc.** Nêu rõ việc phải làm. Người thường xuyên làm ở nhiều nơi thì ghi đủ các địa điểm đó.

**4. Thời hạn hợp đồng.** Hợp đồng xác định thời hạn ghi số tháng hoặc số ngày, ngày bắt đầu và ngày kết thúc, tối đa 36 tháng (Điều 20 Bộ luật Lao động). Hợp đồng không xác định thời hạn chỉ cần ngày bắt đầu.

**5. Tiền lương.** Gồm mức lương theo công việc hoặc chức danh, hình thức trả lương, kỳ hạn trả lương, phụ cấp lương và các khoản bổ sung khác. Mức lương lấy theo thang lương, bảng lương của doanh nghiệp và không thấp hơn lương tối thiểu vùng ([Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026)).

**6. Chế độ nâng bậc, nâng lương.** Ghi điều kiện, thời gian và mức lương sau khi nâng, hoặc dẫn chiếu tới thoả ước lao động tập thể, quy định của doanh nghiệp.

**7. Thời giờ làm việc, thời giờ nghỉ ngơi.** Có thể ghi cụ thể hoặc dẫn chiếu tới nội quy lao động.

**8. Trang bị bảo hộ lao động.** Liệt kê phương tiện bảo vệ cá nhân được cấp, hoặc dẫn chiếu tới quy định của doanh nghiệp và pháp luật về an toàn lao động.

**9. Bảo hiểm xã hội, bảo hiểm y tế, bảo hiểm thất nghiệp.** Thực hiện theo quy định của pháp luật. Hai bên không được thoả thuận bỏ nghĩa vụ đóng bảo hiểm bắt buộc.

**10. Đào tạo, bồi dưỡng, nâng cao trình độ.** Ghi quyền, nghĩa vụ của hai bên về thời gian và kinh phí đào tạo.

## Hợp đồng đang có hiệu lực có phải ký lại không?

**Không.** Hợp đồng đã ký trước 01/3/2027 và còn hiệu lực được tiếp tục thực hiện đến hết thời hạn.

Nhưng khi hai bên **sửa đổi, bổ sung** hợp đồng sau ngày này, ví dụ ký phụ lục tăng lương, thì phải rà soát và sửa các thông tin cho đúng quy định mới (khoản 2 Điều 2 Thông tư 37/2026/TT-BNV). Cách làm gọn là thêm vào phụ lục một dòng cập nhật số định danh cá nhân.

Phụ lục không được dùng để sửa thời hạn của hợp đồng (Điều 22 Bộ luật Lao động).

## Thêm hai ngày nghỉ lễ từ 01/3/2027

[Luật số 52/2026/QH16](/van-ban-luat#luat-52-2026) bổ sung hai ngày nghỉ hưởng nguyên lương vào Điều 112 Bộ luật Lao động:

- **27/7:** Ngày Tổ quốc tri ân và Ngày Thương binh, liệt sĩ
- **24/11:** Ngày Văn hoá Việt Nam

Tổng số ngày nghỉ lễ, Tết trong năm tăng từ 11 lên **13 ngày**. Nếu hợp đồng hoặc nội quy của bạn liệt kê từng ngày lễ, hãy cập nhật danh sách. Cách ghi bền hơn là "nghỉ lễ, Tết theo Điều 112 Bộ luật Lao động".

## Bốn lỗi dễ gặp khi soạn hợp đồng

- **Gộp mọi khoản vào "phụ cấp".** Tiền ăn giữa ca, xăng xe, điện thoại, nhà ở, nuôi con nhỏ và tiền thưởng phải ghi thành **mục riêng**, tách khỏi phụ cấp lương và khoản bổ sung (khoản 5 Điều 3 Thông tư 10/2020/TT-BLĐTBXH). Ghi lẫn dễ dẫn tới tính sai tiền lương đóng BHXH.
- **Bỏ trống ba mục nâng lương, bảo hộ lao động, đào tạo.** Đây đều là nội dung chủ yếu. Chưa có chính sách riêng thì ghi dẫn chiếu tới quy định của công ty.
- **Ký sau khi đã đi làm.** Hợp đồng phải được giao kết trước khi nhận người lao động vào làm việc (khoản 2 Điều 13 Bộ luật Lao động).
- **Giữ bản gốc giấy tờ của người lao động.** Doanh nghiệp không được giữ bản chính giấy tờ tuỳ thân, văn bằng, chứng chỉ (Điều 17). Chỉ lưu bản sao và thông tin cần thiết.

Hợp đồng thử việc ký riêng thì gọn hơn: chỉ cần thời gian thử việc và các nội dung 1, 2, 3, 5, 7, 8 ở trên (khoản 2 Điều 24).

## Việc nên làm trước 01/3/2027

- Sửa mẫu hợp đồng: thay ô "Số CCCD/CMND" bằng "Số định danh cá nhân/Số hộ chiếu".
- Lọc danh sách nhân viên còn lưu số Chứng minh nhân dân cũ và xin bổ sung số định danh cá nhân.
- Cập nhật mẫu phụ lục, nội quy lao động và lịch nghỉ lễ.
- Nếu ký điện tử, báo nhà cung cấp eContract đổi mẫu. Xem thêm [điều kiện của hợp đồng lao động điện tử](/blog/hop-dong-lao-dong-dien-tu).

> Mẫu hợp đồng lao động đủ 10 nội dung, đã dùng ô số định danh cá nhân, có trong [thư viện mẫu biểu](/tai-nguyen), tải miễn phí.

## Căn cứ pháp lý

- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 13, Điều 17, Điều 18, Điều 20, Điều 21, Điều 22, Điều 24, Điều 112 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)
- [Thông tư 37/2026/TT-BNV](/van-ban-luat#tt-37-2026-bnv): Điều 1, Điều 2 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/37-bnv.signed.pdf)
- [Thông tư 10/2020/TT-BLĐTBXH](/van-ban-luat#tt-10-2020): Điều 3 – [tải PDF](https://hdld-storage.moha.gov.vn/hop-dong-lao-dong-public/Thong-tu-so-10-2020-BLDTBXH.pdf)
- [Luật 52/2026/QH16](/van-ban-luat#luat-52-2026): khoản 8 Điều 1 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/luatso52suadoibosungmotsodieucuablld_luat.signed.pdf)
- [Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026): Điều 3, Điều 4 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/399_2026_nd-cp_02112026_6-signed.signed.pdf)`,
  },
  {
    slug: "luong-toi-thieu-vung-2027-nghi-dinh-399",
    title: "Từ 01/01/2027, lương tối thiểu vùng tăng theo Nghị định 399/2026: doanh nghiệp cần làm gì?",
    dek: "Vùng I lên 5.700.000 đồng/tháng, kéo theo trần đóng bảo hiểm thất nghiệp, trần trợ cấp thất nghiệp và việc rà soát thang lương.",
    excerpt:
      "Nghị định 399/2026/NĐ-CP ban hành ngày 02/11/2026 nâng mức lương tối thiểu vùng áp dụng từ 01/01/2027. Bài viết tổng hợp mức mới, danh mục việc phòng nhân sự phải làm trước kỳ đóng đầu năm và các lỗi phổ biến khi điều chỉnh.",
    coverUrl: px(6289029, 1200, 760),
    coverCredit: "Monstera Production / Pexels",
    category: "tien-luong-bao-hiem",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Lương – Bảo hiểm",
    authorNote: "Hơn 12 năm trực tiếp vận hành bảng lương, kê khai BHXH và quyết toán thuế TNCN cho doanh nghiệp 20–3.000 lao động.",
    tags: ["lương tối thiểu vùng", "Nghị định 399/2026", "BHXH 2027"],
    publishedAt: "2026-12-30T08:30:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 7,
    featured: true,
    pinned: true,
    content: `Ngày 02/11/2026, Chính phủ ban hành [Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026) quy định mức lương tối thiểu đối với người lao động làm việc theo hợp đồng lao động. Nghị định áp dụng từ ngày **01/01/2027** và thay thế Nghị định 293/2025/NĐ-CP (Điều 5).

Văn bản này không chỉ tác động đến tiền lương trong hợp đồng. Trần đóng bảo hiểm thất nghiệp và mức trợ cấp thất nghiệp tối đa cũng tính theo lương tối thiểu vùng. Riêng sàn và trần đóng BHXH bắt buộc tính theo mức tham chiếu, không theo lương tối thiểu vùng.

## Mức lương tối thiểu mới từ 01/01/2027

| Vùng | Lương tối thiểu tháng | Lương tối thiểu giờ | Mức tăng so với 2026 |
| --- | --- | --- | --- |
| Vùng I | 5.700.000 đ | 27.400 đ | +390.000 đ |
| Vùng II | 5.080.000 đ | 24.400 đ | +350.000 đ |
| Vùng III | 4.450.000 đ | 21.400 đ | +310.000 đ |
| Vùng IV | 4.040.000 đ | 19.400 đ | +340.000 đ |

Căn cứ: khoản 1 Điều 3 Nghị định 399/2026/NĐ-CP.

Địa bàn từng vùng được liệt kê theo **xã, phường, đặc khu** tại Phụ lục kèm nghị định. Doanh nghiệp có chi nhánh ở nhiều nơi thì chi nhánh hoạt động ở địa bàn nào áp dụng mức của địa bàn đó (điểm b khoản 3 Điều 3), không lấy theo trụ sở chính.

## Bốn việc cần làm đầu năm

1. **Rà soát người có lương thấp hơn mức mới.** Mức lương theo công việc hoặc chức danh của người làm đủ thời giờ và hoàn thành định mức không được thấp hơn lương tối thiểu tháng (khoản 1 Điều 4). Lương theo ngày, tuần, sản phẩm phải quy đổi để so sánh (khoản 3 Điều 4).
2. **Điều chỉnh tiền lương đóng bảo hiểm** cho những người được tăng lương, từ tháng mức lương mới có hiệu lực.
3. **Xem lại thang lương, bảng lương.** Mọi người sử dụng lao động đều phải xây dựng thang lương, tham khảo ý kiến tổ chức đại diện người lao động (nếu có) và công bố công khai tại nơi làm việc trước khi thực hiện ([Điều 93 Bộ luật Lao động](/van-ban-luat#bo-luat-lao-dong-2019)). Luật hiện hành **không yêu cầu đăng ký** thang lương với cơ quan nhà nước.
4. **Tính lại chi phí.** Ngoài phần lương tăng, doanh nghiệp đóng thêm bảo hiểm bằng 21,5% tiền lương đóng trong tháng 01/2027 và **21,3% từ 01/02/2027**, vì mức đóng quỹ tai nạn lao động giảm từ 0,5% còn 0,3% ([Nghị định 424/2026/NĐ-CP](/van-ban-luat#nd-424-2026)).

Nghị định cũng không cho phép lấy lý do tăng lương tối thiểu để xoá bỏ hoặc cắt giảm tiền làm thêm giờ, làm đêm và bồi dưỡng bằng hiện vật (khoản 3 Điều 5).

## Trần bảo hiểm thất nghiệp và trợ cấp thất nghiệp thay đổi

Theo [Luật Việc làm 2025](/van-ban-luat#luat-viec-lam-2025):

- Tiền lương làm căn cứ đóng bảo hiểm thất nghiệp cao nhất bằng 20 lần lương tối thiểu tháng theo vùng (khoản 2 Điều 34), tức **114.000.000 đồng/tháng** tại Vùng I.
- Trợ cấp thất nghiệp hằng tháng bằng 60% bình quân tiền lương đóng của 6 tháng gần nhất, tối đa 5 lần lương tối thiểu vùng (khoản 1 Điều 39), tức **28.500.000 đồng/tháng** tại Vùng I.

> Lưu ý: trần đóng BHXH bắt buộc bằng 20 lần **mức tham chiếu** (50.600.000 đồng/tháng), không tính theo lương tối thiểu vùng. File tính lương cần hai mức trần riêng.

## Ba lỗi dễ dẫn tới bị truy thu

- **Bỏ sót phụ cấp phải đóng.** Phụ cấp lương và khoản bổ sung ghi trong hợp đồng, trả thường xuyên và ổn định mỗi kỳ đều thuộc tiền lương đóng BHXH. Khoản thay đổi theo năng suất, chất lượng công việc thì không tính ([Điều 7 Nghị định 158/2025/NĐ-CP](/van-ban-luat#nd-158-2025)).
- **Lùi ngày quyết định.** Ghi ngày cũ để né điều chỉnh mức đóng không làm thay đổi nghĩa vụ. Đăng ký lương đóng thấp hơn quy định là một trường hợp trốn đóng ([Điều 39 Luật BHXH 2024](/van-ban-luat#luat-bhxh-2024)).
- **Áp nhầm vùng.** Từ khi bỏ cấp huyện, danh mục vùng ghi theo xã, phường, đặc khu. Hãy tra lại từng địa điểm làm việc theo Phụ lục thay vì dùng bảng cũ theo quận, huyện.

## Checklist nhanh

- Lập danh sách lao động có lương dưới mức mới theo từng vùng.
- Ký phụ lục hợp đồng hoặc quyết định điều chỉnh lương.
- Nộp hồ sơ điều chỉnh tiền lương đóng (mẫu D02-LT) cho cơ quan BHXH.
- Cập nhật công thức trong file lương, gồm tỷ lệ 21,3% từ tháng 02/2027, rồi chạy thử một kỳ.
- Thông báo cho người lao động kèm ví dụ cụ thể.
- Rà soát đơn giá các hợp đồng dịch vụ bảo vệ, tạp vụ đang tính theo lương tối thiểu.

Bạn có thể tính nhanh từng mức lương bằng [công cụ tính lương và thuế TNCN](/cong-cu/tinh-luong).

## Căn cứ pháp lý

- [Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026): Điều 3, Điều 4, Điều 5 và Phụ lục địa bàn – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/399_2026_nd-cp_02112026_6-signed.signed.pdf)
- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 93 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)
- [Luật Việc làm (74/2025/QH15)](/van-ban-luat#luat-viec-lam-2025): Điều 34, Điều 39 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/74qh15.signed.pdf)
- [Luật Bảo hiểm xã hội (41/2024/QH15)](/van-ban-luat#luat-bhxh-2024): Điều 31, Điều 39 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2024/9/41-2024-qh15.pdf)
- [Nghị định 158/2025/NĐ-CP](/van-ban-luat#nd-158-2025): Điều 7 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/6/158-ndcp.signed.pdf)
- [Nghị định 424/2026/NĐ-CP](/van-ban-luat#nd-424-2026): Điều 3 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/424_2026_ndcp_27112026-signed.signed.pdf)
- [Quyết định 366/QĐ-BHXH](/van-ban-luat#qd-366-bhxh): mẫu D02-LT – [tải PDF](https://thainguyen.baohiemxahoi.gov.vn:4545/File_Server_BHXH/documents/BHXHVN_366-QD-BHXH_2942026.pdf)`,
  },
  {
    slug: "quyet-toan-thue-tncn-2026-checklist",
    title: "Quyết toán thuế TNCN 2026: checklist 9 việc phòng nhân sự phải xong trước 31/3/2027",
    dek: "Biểu 5 bậc, giảm trừ 15,5 triệu áp cho cả năm 2026 — kể cả phần thu nhập trước 01/7/2026.",
    excerpt:
      "Hướng dẫn quyết toán thuế thu nhập cá nhân kỳ 2026 theo Luật Thuế TNCN 2025 và Nghị định 253/2026: ai được uỷ quyền cho doanh nghiệp, khoản nào miễn thuế, mẫu tờ khai và hạn nộp, kèm điều khoản trích dẫn.",
    coverUrl: px(6693656, 1200, 760),
    coverCredit: "Tima Miroshnichenko / Pexels",
    category: "tien-luong-bao-hiem",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Lương – Bảo hiểm",
    authorNote: "Hơn 12 năm trực tiếp vận hành bảng lương, kê khai BHXH và quyết toán thuế TNCN cho doanh nghiệp 20–3.000 lao động.",
    tags: ["thuế TNCN", "quyết toán 2026", "giảm trừ gia cảnh"],
    publishedAt: "2026-12-29T09:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 8,
    featured: true,
    content: `[Luật Thuế thu nhập cá nhân 2025 (Luật số 109/2025/QH15)](/van-ban-luat#luat-thue-tncn-2025) có hiệu lực chung từ 01/7/2026. Riêng quy định về tiền lương, tiền công của cá nhân cư trú áp dụng **từ kỳ tính thuế năm 2026** (khoản 2 Điều 29). Khi quyết toán đầu năm 2027, cả 12 tháng của năm 2026 được tính theo biểu thuế mới.

## Hai thay đổi lớn nhất

**Giảm trừ gia cảnh** ([Nghị quyết 110/2025/UBTVQH15](/van-ban-luat#nq-110-2025) và Điều 10 Luật Thuế TNCN 2025):

| Khoản giảm trừ | Đến kỳ 2025 | Từ kỳ 2026 |
| --- | --- | --- |
| Bản thân người nộp thuế | 11.000.000 đ/tháng | 15.500.000 đ/tháng |
| Mỗi người phụ thuộc | 4.400.000 đ/tháng | 6.200.000 đ/tháng |

**Biểu thuế lũy tiến rút gọn từ 7 bậc còn 5 bậc** (Điều 9 Luật Thuế TNCN 2025):

| Bậc | Thu nhập tính thuế/tháng | Thuế suất | Tính nhanh |
| --- | --- | --- | --- |
| 1 | Đến 10 triệu | 5% | 5% × TNTT |
| 2 | Trên 10 – 30 triệu | 10% | 10% × TNTT − 0,5 triệu |
| 3 | Trên 30 – 60 triệu | 20% | 20% × TNTT − 3,5 triệu |
| 4 | Trên 60 – 100 triệu | 30% | 30% × TNTT − 9,5 triệu |
| 5 | Trên 100 triệu | 35% | 35% × TNTT − 14,5 triệu |

Với người không có người phụ thuộc và đóng đủ 10,5% bảo hiểm, mức lương bắt đầu phát sinh thuế tăng từ khoảng 12,3 triệu lên **17,3 triệu đồng/tháng**. Người có một người phụ thuộc là khoảng 24,2 triệu.

## Checklist 9 việc trước hạn 31/3/2027

1. **Rà soát người phụ thuộc.** Người phụ thuộc và hồ sơ chứng minh cần đăng ký trước 31/12 của năm tính thuế. Nếu trong năm chưa tính giảm trừ thì vẫn được tính lại kể từ tháng phát sinh nghĩa vụ nuôi dưỡng (khoản 2 Điều 48 [Nghị định 253/2026/NĐ-CP](/van-ban-luat#nd-253-2026)).
2. **Lập danh sách uỷ quyền quyết toán.** Người lao động được uỷ quyền khi chỉ có thu nhập từ một nơi, ký hợp đồng lao động **từ 3 tháng trở lên** và **đang làm việc tại đó vào thời điểm quyết toán**, kể cả khi không làm đủ 12 tháng trong năm (khoản 2 Điều 51 Nghị định 253/2026/NĐ-CP). Người có thêm thu nhập nơi khác bình quân không quá 15 triệu đồng/tháng, đã khấu trừ 10%, vẫn được uỷ quyền. Dùng mẫu 08/UQ-QTT-TNCN.
3. **Tách nhóm phải tự quyết toán:** người đã nghỉ việc trước thời điểm quyết toán, người có nhiều nguồn thu nhập không thuộc trường hợp trên, người muốn trừ khoản chi y tế, giáo dục hoặc từ thiện (khoản 3 Điều 51). Người có số thuế phải nộp nhỏ hơn số đã nộp mà không yêu cầu hoàn hoặc bù trừ thì không phải quyết toán (khoản 1 Điều 51).
4. **Tổng hợp thu nhập theo thời điểm chi trả** (khoản 3 Điều 8 Luật Thuế TNCN 2025). Lương tháng 12/2025 trả trong tháng 01/2026 thuộc kỳ tính thuế 2026.
5. **Tách các khoản miễn thuế.** Tiền lương làm đêm, làm thêm giờ và tiền trả cho ngày phép không nghỉ được miễn thuế phần **đúng mức và đúng điều kiện của pháp luật lao động**; phần vượt phải tính thuế. Doanh nghiệp cần lập bảng kê thời gian làm đêm, làm thêm giờ (Điều 26 Nghị định 253/2026/NĐ-CP).
6. **Kiểm tra tiền ăn giữa ca.** Phần chi bằng tiền vượt 1,2 triệu đồng/người/tháng tính vào thu nhập chịu thuế; tổ chức nấu ăn, mua suất ăn, phát phiếu ăn thì không tính (Điều 8 Nghị định 253/2026/NĐ-CP).
7. **Đối chiếu số thuế đã khấu trừ** với số phải nộp cả năm theo biểu mới, xác định phần nộp thừa hoặc còn thiếu.
8. **Cấp chứng từ khấu trừ thuế điện tử** cho người không uỷ quyền quyết toán. Người đã uỷ quyền thì không phải cấp (khoản 2 Điều 24 [Nghị định 254/2026/NĐ-CP](/van-ban-luat#nd-254-2026)).
9. **Nộp tờ khai quyết toán** mẫu 05/QTT-TNCN kèm các bảng kê ở mục dưới, rồi lưu đủ bảng lương, bảng chấm công và hồ sơ giảm trừ.

## Hồ sơ doanh nghiệp nộp

| Mẫu | Dùng cho |
| --- | --- |
| 05/QTT-TNCN | Tờ khai quyết toán của tổ chức trả thu nhập |
| 05-1/BK-QTT-TNCN | Người tính thuế theo biểu lũy tiến (hợp đồng từ 3 tháng) |
| 05-2/BK-QTT-TNCN | Người tính thuế theo thuế suất toàn phần (không ký hợp đồng hoặc dưới 3 tháng, không cư trú) |
| 05-3/BK-QTT-TNCN | Người phụ thuộc được giảm trừ |

Mẫu ban hành kèm [Thông tư 89/2026/TT-BTC](/van-ban-luat#tt-89-2026-btc) (Điều 22 và Phụ lục).

**Hạn nộp** theo khoản 5 Điều 10 [Nghị định 252/2026/NĐ-CP](/van-ban-luat#nd-252-2026): doanh nghiệp nộp chậm nhất **31/3/2027**; cá nhân tự quyết toán chậm nhất ngày cuối tháng 4/2027. Ngày 30/4 là ngày lễ, cá nhân nên nộp trước kỳ nghỉ.

## Tình huống hay vấp

**Làm việc ở hai nơi.** Mỗi người phụ thuộc chỉ được tính giảm trừ một lần vào một người nộp thuế trong năm. Nơi ký hợp đồng từ 3 tháng trở lên khấu trừ theo biểu lũy tiến, kể cả khi người lao động ký như vậy ở nhiều nơi. Nơi không ký hợp đồng hoặc ký dưới 3 tháng khấu trừ 10% cho mỗi lần chi **từ 5 triệu đồng** trở lên (khoản 2 Điều 50 Nghị định 253/2026/NĐ-CP).

**Truy lĩnh lương sang năm sau.** Lương tháng 12/2026 trả bổ sung trong tháng 02/2027 thuộc kỳ tính thuế 2027, vì thu nhập tính theo thời điểm chi trả. File lương nên tách dòng "truy lĩnh" để không tính trùng.

**Chi phúc lợi.** Mức "1 tháng lương bình quân" là mức khống chế chi phí được trừ khi tính thuế **thu nhập doanh nghiệp** (Điều 10 [Nghị định 320/2025/NĐ-CP](/van-ban-luat#nd-320-2025)). Đây không phải ngưỡng miễn thuế TNCN. Khoản phúc lợi có chịu thuế TNCN hay không phải xét theo từng khoản tại Điều 8 Nghị định 253/2026/NĐ-CP.

> Lỗi cần kiểm tra đầu tiên là file lương còn giữ công thức 7 bậc của năm 2025. Với lương 30 triệu đồng, không có người phụ thuộc và đóng đủ bảo hiểm, chênh lệch giữa hai cách tính là khoảng 992.000 đồng mỗi tháng.

Để đối chiếu nhanh một mức lương cụ thể, hãy dùng [công cụ tính lương và thuế TNCN](/cong-cu/tinh-luong). Nếu cần người chuẩn bị hồ sơ, xem [dịch vụ hỗ trợ quyết toán thuế TNCN](/dich-vu/quyet-toan-thue-tncn).

## Căn cứ pháp lý

- [Luật Thuế thu nhập cá nhân (109/2025/QH15)](/van-ban-luat#luat-thue-tncn-2025): Điều 4, Điều 8, Điều 9, Điều 10, Điều 29 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat109-2025.pdf)
- [Nghị quyết 110/2025/UBTVQH15](/van-ban-luat#nq-110-2025): Điều 1, Điều 2 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/11/nq110cuaubtvqh.pdf)
- [Nghị định 253/2026/NĐ-CP](/van-ban-luat#nd-253-2026): Điều 8, Điều 26, Điều 48, Điều 50, Điều 51 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/253m-ndcp.signed.pdf)
- [Thông tư 87/2026/TT-BTC](/van-ban-luat#tt-87-2026-btc): hồ sơ người phụ thuộc – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/87-btc.signed.pdf)
- [Nghị định 252/2026/NĐ-CP](/van-ban-luat#nd-252-2026): khoản 5 Điều 10 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/252-ndcp.signed.pdf)
- [Thông tư 89/2026/TT-BTC](/van-ban-luat#tt-89-2026-btc): Điều 22 và mẫu biểu – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/89-btc.signed.pdf)
- [Nghị định 254/2026/NĐ-CP](/van-ban-luat#nd-254-2026): Điều 24 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/254-ndcp.signed.pdf)
- [Nghị định 320/2025/NĐ-CP](/van-ban-luat#nd-320-2025): Điều 10 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/320-ndcp.signed.pdf)`,
  },
  {
    slug: "nguong-dong-bhxh-2027",
    title: "Ngưỡng đóng BHXH bắt buộc 2027: sàn bằng mức tham chiếu, trần 20 lần mức tham chiếu",
    dek: "Luật BHXH 2024 tính sàn và trần theo mức tham chiếu, còn BHTN theo lương tối thiểu vùng. Đây là công thức và ví dụ số.",
    excerpt:
      "Từ 2027, tiền lương làm căn cứ đóng BHXH bắt buộc thấp nhất bằng mức tham chiếu 2.530.000 đồng và cao nhất bằng 20 lần mức này; trần BHTN tính theo lương tối thiểu vùng. Bài viết có tỷ lệ đóng mới từ 01/02/2027 và ví dụ cho mức lương 45 triệu.",
    coverUrl: px(6694570, 1200, 760),
    coverCredit: "Tima Miroshnichenko / Pexels",
    category: "tien-luong-bao-hiem",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Lương – Bảo hiểm",
    authorNote: "Hơn 12 năm trực tiếp vận hành bảng lương, kê khai BHXH và quyết toán thuế TNCN cho doanh nghiệp 20–3.000 lao động.",
    tags: ["BHXH 2027", "BHTN", "tỷ lệ đóng"],
    publishedAt: "2026-12-28T08:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 6,
    content: `Ba loại bảo hiểm bắt buộc hiện dùng **hai mức trần khác nhau**: BHXH và BHYT tính theo mức tham chiếu, BHTN tính theo lương tối thiểu vùng. Nhiều file lương sai vì dùng chung một con số.

## Tỷ lệ đóng năm 2027

| Quỹ | Người lao động | Doanh nghiệp |
| --- | --- | --- |
| Hưu trí và tử tuất | 8% | 14% |
| Ốm đau và thai sản | – | 3% |
| Tai nạn lao động, bệnh nghề nghiệp | – | 0,5% trong tháng 01; **0,3% từ 01/02/2027** |
| Bảo hiểm y tế | 1,5% | 3% |
| Bảo hiểm thất nghiệp | 1% | 1% |
| **Tổng** | **10,5%** | **21,5% trong tháng 01; 21,3% từ 01/02/2027** |

Mức 0,3% áp dụng đến hết 31/12/2027, từ 01/01/2028 trở lại 0,5% (khoản 1 Điều 3 [Nghị định 424/2026/NĐ-CP](/van-ban-luat#nd-424-2026)). Doanh nghiệp mới thành lập từ hợp tác xã hoặc chuyển đổi từ hộ kinh doanh, có 1–10 lao động, được áp dụng mức 0% trong 12 tháng theo điều kiện của nghị định này.

## Cách xác định tiền lương làm căn cứ

- **Sàn BHXH:** bằng mức tham chiếu. **Trần BHXH:** bằng 20 lần mức tham chiếu (điểm đ khoản 1 Điều 31 [Luật BHXH 2024](/van-ban-luat#luat-bhxh-2024)). Khi lương cơ sở chưa bị bãi bỏ, mức tham chiếu bằng lương cơ sở ([Điều 5 Nghị định 158/2025/NĐ-CP](/van-ban-luat#nd-158-2025)), hiện là **2.530.000 đồng** ([Nghị định 161/2026/NĐ-CP](/van-ban-luat#nd-161-2026)). Trần vì vậy là **50.600.000 đồng/tháng**.
- **BHYT:** bằng 4,5% tiền lương đóng BHXH bắt buộc, doanh nghiệp đóng hai phần ba, người lao động đóng một phần ba (khoản 1 Điều 6 [Nghị định 188/2025/NĐ-CP](/van-ban-luat#nd-188-2025)). Vì cùng căn cứ nên cũng dừng ở 50.600.000 đồng.
- **Trần BHTN:** bằng 20 lần lương tối thiểu tháng theo vùng (khoản 2 Điều 34 [Luật Việc làm 2025](/van-ban-luat#luat-viec-lam-2025)), tức 114.000.000 đồng/tháng tại Vùng I từ năm 2027.
- **Lương tối thiểu vùng vẫn có tác dụng.** Mức lương trong hợp đồng của người làm đủ thời giờ không được thấp hơn 5.700.000 / 5.080.000 / 4.450.000 / 4.040.000 đồng tuỳ vùng ([Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026)). Đây là sàn của tiền lương, không phải sàn đóng BHXH theo luật.

Tiền lương đóng gồm mức lương theo công việc hoặc chức danh, phụ cấp lương và các khoản bổ sung trả thường xuyên, ổn định (điểm b khoản 1 Điều 31 Luật BHXH 2024).

## Ví dụ: lương 45 triệu, Vùng I

| Khoản người lao động đóng | Căn cứ | Tỷ lệ | Số tiền |
| --- | --- | --- | --- |
| BHXH và BHYT | 45.000.000 | 9,5% | 4.275.000 |
| BHTN | 45.000.000 | 1% | 450.000 |
| **Tổng khấu trừ** | 45.000.000 | **10,5%** | **4.725.000** |

| Doanh nghiệp đóng | Tỷ lệ | Số tiền | Tổng chi phí một tháng |
| --- | --- | --- | --- |
| Tháng 01/2027 | 21,5% | 9.675.000 | 54.675.000 |
| Từ 01/02/2027 | 21,3% | 9.585.000 | 54.585.000 |

Số trên chưa gồm kinh phí công đoàn.

Nếu người này có lương 80 triệu, phần vượt 50,6 triệu **không phải đóng BHXH, BHYT** nhưng **vẫn đóng BHTN**, vì trần BHTN Vùng I là 114 triệu. File tính lương cần hai ô căn cứ riêng.

## Ba thời điểm cần điều chỉnh

1. Khi lương tối thiểu vùng thay đổi: kiểm tra mức lương trong hợp đồng và trần BHTN.
2. Khi doanh nghiệp tăng lương hoặc phụ cấp trả thường xuyên: nộp hồ sơ điều chỉnh ngay trong tháng thay đổi.
3. Khi mức tham chiếu hoặc tỷ lệ đóng thay đổi: cập nhật công thức, gần nhất là mốc 01/02/2027.

## Hồ sơ cần gửi

- **Mẫu D02-LT:** danh sách người lao động tham gia, điều chỉnh đóng BHXH, BHYT, BHTN.
- **Mẫu TK3-TS:** tờ khai của đơn vị, dùng khi đăng ký hoặc thay đổi thông tin đơn vị.
- Quyết định tăng lương hoặc phụ lục hợp đồng: lưu tại đơn vị để đối chiếu.

Các mẫu ban hành kèm [Quyết định 366/QĐ-BHXH](/van-ban-luat#qd-366-bhxh).

## Đóng chậm thì sao?

Hạn đóng chậm nhất là ngày cuối cùng của tháng tiếp theo ngay sau tháng đóng (khoản 4 Điều 34 Luật BHXH 2024). Quá hạn này, doanh nghiệp phải nộp đủ số tiền chậm đóng và nộp thêm **0,03%/ngày** tính trên số tiền và số ngày chậm đóng (Điều 40). Không có khoảng "miễn" 30 ngày đầu.

Nếu sau 60 ngày kể từ hạn đóng mà vẫn chưa đóng đủ và đã được đôn đốc, hành vi có thể bị xác định là trốn đóng (Điều 39 và [Nghị định 274/2025/NĐ-CP](/van-ban-luat#nd-274-2025)).

> Ví dụ: chậm đóng 100 triệu đồng trong 20 ngày thì phải nộp thêm 100.000.000 × 0,03% × 20 = 600.000 đồng.

## Căn cứ pháp lý

- [Luật Bảo hiểm xã hội (41/2024/QH15)](/van-ban-luat#luat-bhxh-2024): Điều 31, Điều 33, Điều 34, Điều 38, Điều 39, Điều 40 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2024/9/41-2024-qh15.pdf)
- [Nghị định 158/2025/NĐ-CP](/van-ban-luat#nd-158-2025): Điều 5, Điều 7 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/6/158-ndcp.signed.pdf)
- [Nghị định 161/2026/NĐ-CP](/van-ban-luat#nd-161-2026): khoản 2 Điều 3 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/161-ndcp.signed.pdf)
- [Nghị định 424/2026/NĐ-CP](/van-ban-luat#nd-424-2026): Điều 3 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/424_2026_ndcp_27112026-signed.signed.pdf)
- [Nghị định 188/2025/NĐ-CP](/van-ban-luat#nd-188-2025): Điều 4, Điều 6 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/188-ndcp.signed.pdf)
- [Luật Việc làm (74/2025/QH15)](/van-ban-luat#luat-viec-lam-2025): Điều 33, Điều 34 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/74qh15.signed.pdf)
- [Nghị định 274/2025/NĐ-CP](/van-ban-luat#nd-274-2025): chậm đóng, trốn đóng – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/10/274-nd.signed.pdf)
- [Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026): Điều 3 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/399_2026_nd-cp_02112026_6-signed.signed.pdf)
- [Quyết định 366/QĐ-BHXH](/van-ban-luat#qd-366-bhxh): mẫu D02-LT, TK3-TS – [tải PDF](https://thainguyen.baohiemxahoi.gov.vn:4545/File_Server_BHXH/documents/BHXHVN_366-QD-BHXH_2942026.pdf)`,
  },
  {
    slug: "luat-viec-lam-2025-tro-cap-that-nghiep",
    title: "Luật Việc làm 2025: 5 điểm về trợ cấp thất nghiệp người lao động nên đọc trước khi nghỉ việc",
    dek: "Mức hưởng, thời gian hưởng, hạn nộp hồ sơ và nghĩa vụ thông báo tìm việc hằng tháng.",
    excerpt:
      "Luật Việc làm 2025 có hiệu lực từ 01/01/2026. Bài viết tóm tắt điều kiện, mức hưởng, thời gian hưởng trợ cấp thất nghiệp, mốc 3 ngày làm việc để thông báo tìm việc và việc doanh nghiệp phải làm khi lao động nghỉ.",
    coverUrl: px(5439153, 1200, 760),
    coverCredit: "Tima Miroshnichenko / Pexels",
    category: "luat-lao-dong",
    author: "Chị HR",
    authorRole: "Cố vấn pháp chế lao động",
    authorNote: "11 năm xử lý hồ sơ thanh tra, hoà giải và tranh chấp lao động cho doanh nghiệp tại TP.HCM.",
    tags: ["Luật Việc làm 2025", "trợ cấp thất nghiệp", "BHTN"],
    publishedAt: "2026-12-20T07:30:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 6,
    content: `Nhiều người chỉ tra cứu bảo hiểm thất nghiệp khi đã nghỉ việc, lúc đó có thể lỡ hạn. [Luật Việc làm 2025](/van-ban-luat#luat-viec-lam-2025) (Luật số 74/2025/QH15) có hiệu lực từ 01/01/2026. Dưới đây là năm điểm nên nắm trước.

## 1. Điều kiện hưởng

Theo Điều 38, người lao động cần có đủ các điều kiện chính sau:

- Chấm dứt hợp đồng đúng pháp luật. Người đơn phương nghỉ việc trái luật hoặc nghỉ khi đủ điều kiện hưởng lương hưu thì không được hưởng.
- Đã đóng BHTN từ đủ 12 tháng trong 24 tháng trước khi nghỉ. Với hợp đồng từ 1 tháng đến dưới 12 tháng, tính trong 36 tháng trước khi nghỉ.
- Nộp đủ hồ sơ **trong 3 tháng** kể từ ngày chấm dứt hợp đồng.
- Trong 10 ngày làm việc từ ngày nộp đủ hồ sơ, chưa có việc làm thuộc diện đóng BHXH bắt buộc và không thuộc các trường hợp loại trừ khác.

## 2. Mức hưởng và mức trần

Mức hưởng hằng tháng bằng **60% bình quân tiền lương đóng BHTN của 6 tháng gần nhất** trước khi nghỉ, tối đa 5 lần lương tối thiểu tháng theo vùng tại tháng cuối cùng đóng BHTN (khoản 1 Điều 39).

| Vùng | Trần trợ cấp mỗi tháng từ 01/01/2027 |
| --- | --- |
| Vùng I | 28.500.000 đ |
| Vùng II | 25.400.000 đ |
| Vùng III | 22.250.000 đ |
| Vùng IV | 20.200.000 đ |

Mức trần tính theo lương tối thiểu tại [Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026).

## 3. Thời gian hưởng theo số tháng đóng

Đóng đủ 12 tháng đến đủ 36 tháng được hưởng 3 tháng. Sau đó, cứ đóng đủ thêm 12 tháng thì hưởng thêm 1 tháng, tối đa 12 tháng (khoản 2 Điều 39).

| Số tháng đã đóng | Số tháng được hưởng |
| --- | --- |
| 12 – 36 | 3 |
| 48 | 4 |
| 60 | 5 |
| 96 | 8 |
| 144 trở lên | 12 |

Thời điểm bắt đầu hưởng là ngày làm việc thứ 11 kể từ ngày nộp đủ hồ sơ (khoản 3 Điều 39). Tháng lẻ chưa được tính hưởng có thể được bảo lưu theo [Nghị định 374/2025/NĐ-CP](/van-ban-luat#nd-374-2025).

## 4. Hỗ trợ đào tạo, nâng cao kỹ năng nghề

Người đang hưởng trợ cấp thất nghiệp được hỗ trợ học phí và **tiền ăn trong thời gian học**, tổng thời gian không quá 6 tháng. Người không hưởng trợ cấp vẫn có thể được hỗ trợ nếu đã đóng BHTN từ đủ 9 tháng trong 36 tháng trước khi nghỉ và đáp ứng các điều kiện khác (Điều 37).

## 5. Thông báo tìm việc hằng tháng

Người đang hưởng phải thông báo về việc tìm việc mỗi tháng, trực tiếp hoặc qua Cổng Dịch vụ công Quốc gia. Từ tháng thứ hai, hạn thông báo là **3 ngày làm việc kể từ ngày đầu tiên của tháng hưởng** (Điều 21 Nghị định 374/2025/NĐ-CP). Ngày cụ thể ghi trong phụ lục của quyết định hưởng.

Không thông báo thì bị tạm dừng hưởng, và thời gian tạm dừng không được bảo lưu. Không thông báo 3 tháng liên tục thì bị chấm dứt hưởng (Điều 41 Luật Việc làm 2025).

## Doanh nghiệp cần làm gì khi lao động nghỉ việc

- **Thanh toán trong 14 ngày làm việc** kể từ ngày chấm dứt hợp đồng; một số trường hợp như thay đổi cơ cấu, chia tách, thiên tai được kéo dài nhưng không quá **30 ngày** ([Điều 48 Bộ luật Lao động](/van-ban-luat#bo-luat-lao-dong-2019)).
- **Xác nhận thời gian đóng BHXH, BHTN** và trả lại bản chính giấy tờ đã giữ (khoản 3 Điều 48).
- **Đóng đủ BHTN** cho người nghỉ. Nếu không đóng đủ, doanh nghiệp phải trả khoản tiền tương ứng với chế độ người lao động được hưởng (khoản 7 Điều 33 Luật Việc làm 2025).
- **Thông báo chấm dứt hợp đồng bằng văn bản**, ghi đúng căn cứ, vì người lao động cần giấy này để nộp hồ sơ.
- **Kiểm tra trợ cấp thôi việc** cho thời gian làm việc chưa tham gia BHTN, ví dụ giai đoạn trước 01/01/2009. Khoản này do doanh nghiệp trả (Điều 46 Bộ luật Lao động).

> Hãy để ngày nghỉ trên quyết định, ngày báo giảm BHXH và ngày xác nhận thời gian đóng khớp nhau. Lệch ngày là lý do khiến hồ sơ phải làm lại.

## Căn cứ pháp lý

- [Luật Việc làm (74/2025/QH15)](/van-ban-luat#luat-viec-lam-2025): Điều 33, Điều 37, Điều 38, Điều 39, Điều 40, Điều 41 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/74qh15.signed.pdf)
- [Nghị định 374/2025/NĐ-CP](/van-ban-luat#nd-374-2025): Điều 21 và quy định về bảo lưu thời gian đóng – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/374-1.signed.pdf)
- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 45, Điều 46, Điều 48 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)
- [Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026): Điều 3 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/399_2026_nd-cp_02112026_6-signed.signed.pdf)`,
  },
  {
    slug: "don-phuong-cham-dut-hop-dong-quy-trinh-5-buoc",
    title: "Đơn phương chấm dứt hợp đồng: quy trình 5 bước để không bị tòa tuyên trái luật",
    dek: "Đúng lý do thôi chưa đủ. Sai thời hạn báo trước hoặc thiếu căn cứ đánh giá cũng khiến quyết định trái luật.",
    excerpt:
      "Trình tự đơn phương chấm dứt hợp đồng lao động theo Điều 36 Bộ luật Lao động 2019: các lý do được phép, thời hạn báo trước theo từng loại hợp đồng, hồ sơ cần có và khoản phải trả khi chấm dứt trái luật.",
    coverUrl: px(36733320, 1200, 760),
    coverCredit: "Vitaly Gariev / Pexels",
    category: "luat-lao-dong",
    author: "Chị HR",
    authorRole: "Cố vấn pháp chế lao động",
    authorNote: "11 năm xử lý hồ sơ thanh tra, hoà giải và tranh chấp lao động cho doanh nghiệp tại TP.HCM.",
    tags: ["chấm dứt hợp đồng", "Bộ luật Lao động", "tranh chấp"],
    publishedAt: "2026-11-19T08:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 7,
    content: `[Điều 36 Bộ luật Lao động 2019](/van-ban-luat#bo-luat-lao-dong-2019) cho phép người sử dụng lao động đơn phương chấm dứt hợp đồng trong một số trường hợp. Hai điều kiện phải cùng đạt: **lý do nằm trong danh sách của luật** và **báo trước đúng thời hạn**.

Bài này chỉ nói về đơn phương chấm dứt. Sa thải là hình thức kỷ luật, có căn cứ và trình tự riêng tại Điều 122 đến Điều 125.

## Năm bước thực hiện

**Bước 1 — Xác định lý do.** Các lý do thường gặp tại khoản 1 Điều 36:

- Thường xuyên không hoàn thành công việc theo tiêu chí trong **quy chế đánh giá** của doanh nghiệp (điểm a).
- Ốm đau, tai nạn đã điều trị liên tục mà chưa hồi phục: 12 tháng với hợp đồng không xác định thời hạn; 6 tháng với hợp đồng từ 12 đến 36 tháng; quá nửa thời hạn với hợp đồng dưới 12 tháng (điểm b).
- Thiên tai, dịch bệnh, địch họa, di dời hoặc thu hẹp sản xuất theo yêu cầu của cơ quan nhà nước, đã tìm mọi cách khắc phục mà vẫn phải giảm chỗ làm (điểm c).
- **Tự ý bỏ việc từ 5 ngày làm việc liên tục** trở lên không có lý do chính đáng (điểm e).
- Cung cấp thông tin không trung thực khi ký hợp đồng, làm ảnh hưởng đến việc tuyển dụng (điểm g).

Cho thôi việc do thay đổi cơ cấu hoặc lý do kinh tế đi theo Điều 42, không theo Điều 36.

**Bước 2 — Chuẩn bị bằng chứng.** Với lý do không hoàn thành công việc, phải có quy chế đánh giá mức độ hoàn thành do doanh nghiệp ban hành sau khi tham khảo ý kiến tổ chức đại diện người lao động (nếu có). Kèm theo là chỉ tiêu đã giao, kết quả từng kỳ, biên bản nhắc nhở.

**Bước 3 — Báo trước đúng hạn** (khoản 2 Điều 36):

| Loại hợp đồng hoặc trường hợp | Thời hạn báo trước tối thiểu |
| --- | --- |
| Không xác định thời hạn | 45 ngày |
| Xác định thời hạn từ 12 đến 36 tháng | 30 ngày |
| Dưới 12 tháng, hoặc chấm dứt do ốm đau kéo dài | 3 ngày làm việc |
| Tự ý bỏ việc từ 5 ngày làm việc liên tục; không có mặt sau khi hết tạm hoãn hợp đồng | Không phải báo trước |

Một số ngành, nghề đặc thù có thời hạn riêng theo quy định của Chính phủ.

**Bước 4 — Kiểm tra trường hợp bị cấm.** Theo Điều 37, không được đơn phương chấm dứt khi người lao động:

- đang ốm đau, tai nạn, điều trị theo chỉ định của cơ sở khám chữa bệnh (trừ trường hợp ốm kéo dài nêu ở Bước 1);
- đang nghỉ hằng năm, nghỉ việc riêng hoặc nghỉ khác được doanh nghiệp đồng ý;
- đang mang thai, nghỉ thai sản hoặc nuôi con dưới 12 tháng tuổi.

**Bước 5 — Thông báo bằng văn bản và thanh toán.** Gửi thông báo chấm dứt hợp đồng (Điều 45). Trong 14 ngày làm việc, thanh toán tiền lương, tiền ngày phép chưa nghỉ, trợ cấp thôi việc nếu thuộc diện hưởng; đồng thời xác nhận thời gian đóng BHXH và trả giấy tờ (Điều 48). Người tự ý bỏ việc từ 5 ngày làm việc liên tục không được trợ cấp thôi việc (Điều 46).

## Có phải lấy ý kiến công đoàn không?

Điều 36 không yêu cầu lấy ý kiến công đoàn cho từng quyết định đơn phương chấm dứt. Việc tham khảo ý kiến là bắt buộc ở các khâu khác:

- khi ban hành quy chế đánh giá mức độ hoàn thành công việc (điểm a khoản 1 Điều 36);
- khi cho thôi việc vì thay đổi cơ cấu hoặc lý do kinh tế: phải trao đổi với tổ chức đại diện người lao động và báo trước 30 ngày cho UBND cấp tỉnh và người lao động (khoản 6 Điều 42);
- khi xử lý kỷ luật, tổ chức đại diện người lao động phải được mời tham gia họp (Điều 122).

## Nếu bị tuyên trái luật, doanh nghiệp phải trả gì?

Theo Điều 41:

- Nhận người lao động trở lại làm việc; trả tiền lương, đóng BHXH, BHYT, BHTN cho những ngày không được làm việc, cộng ít nhất **2 tháng tiền lương**.
- Người lao động không muốn quay lại: trả thêm trợ cấp thôi việc.
- Doanh nghiệp không muốn nhận lại và người lao động đồng ý: trả thêm trợ cấp thôi việc và một khoản bồi thường do hai bên thoả thuận, **ít nhất bằng 2 tháng tiền lương**.
- Vi phạm thời hạn báo trước: trả thêm tiền lương cho những ngày không báo trước.

## Ba chi tiết thường bị bỏ sót

- **Phạt tiền, cắt lương thay kỷ luật** bị cấm (khoản 2 Điều 127). Mỗi hành vi vi phạm cũng chỉ áp dụng một hình thức kỷ luật (khoản 2 Điều 122).
- **Nhầm hai mốc nghỉ việc.** 5 ngày làm việc *liên tục* là căn cứ đơn phương chấm dứt (Điều 36). 5 ngày *cộng dồn* trong 30 ngày hoặc 20 ngày cộng dồn trong 365 ngày là căn cứ sa thải (khoản 4 Điều 125).
- **Không lưu bằng chứng giao nhận.** Nên có biên bản giao, email có xác nhận hoặc gửi phát bảo đảm.

> Mỗi vụ việc có tình tiết riêng. Trước khi ra quyết định với trường hợp có nguy cơ tranh chấp, nên nhờ người có chuyên môn xem lại hồ sơ.

## Căn cứ pháp lý

- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 36, Điều 37, Điều 41, Điều 42, Điều 45, Điều 46, Điều 48, Điều 122, Điều 125, Điều 127 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)
- [Nghị định 145/2020/NĐ-CP](/van-ban-luat#nd-145-2020): Điều 8, Điều 70 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/12/145.signed.pdf)`,
  },
  {
    slug: "onboarding-30-60-90",
    title: "Onboarding 30–60–90 ngày: kế hoạch mẫu cho nhân viên mới",
    dek: "Tuần đầu mơ hồ khiến người mới nản. Kế hoạch theo mốc giúp hai bên biết rõ phải làm gì và khi nào.",
    excerpt:
      "Mẫu kế hoạch chào đón nhân viên mới theo mốc 30-60-90 ngày: việc của từng bên, cách khớp với thời gian thử việc theo luật, biểu mẫu phản hồi và cách đo hiệu quả onboarding.",
    coverUrl: px(5989931, 1200, 760),
    coverCredit: "cottonbro studio / Pexels",
    category: "tuyen-dung",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Đào tạo & Onboarding",
    authorNote: "Biên soạn quy trình tiếp nhận nhân viên mới và biểu mẫu đánh giá cho phòng nhân sự.",
    tags: ["onboarding", "giữ chân nhân tài", "thử việc"],
    publishedAt: "2026-11-26T07:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 6,
    content: `Người mới nghỉ sớm không phải lúc nào cũng vì lương. Những lý do dễ gặp là không ai hướng dẫn, không rõ tiêu chí qua thử việc, hoặc quản lý quá bận. Kế hoạch 30–60–90 ngày giúp xử lý các điểm đó bằng việc cụ thể, có người chịu trách nhiệm và có mốc kiểm tra.

## Khớp kế hoạch với thời gian thử việc

30–60–90 ngày là mốc **hội nhập**, không phải thời gian thử việc. Theo [Điều 25 Bộ luật Lao động](/van-ban-luat#bo-luat-lao-dong-2019), thời gian thử việc tối đa là:

| Công việc | Thử việc tối đa |
| --- | --- |
| Người quản lý doanh nghiệp | 180 ngày |
| Cần trình độ từ cao đẳng trở lên | 60 ngày |
| Cần trình độ trung cấp, công nhân kỹ thuật, nhân viên nghiệp vụ | 30 ngày |
| Công việc khác | 6 ngày làm việc |

Mỗi công việc chỉ được thử việc **một lần**. Khi kết thúc thử việc, doanh nghiệp phải thông báo kết quả (Điều 27), không được gia hạn thử việc quá mức trên.

## Tuần 0: trước ngày nhận việc

- Gửi email chào mừng kèm lịch ngày đầu, bản đồ, người đón, danh sách cần mang.
- Chuẩn bị thiết bị, tài khoản, phân quyền hệ thống — kiểm tra đã đăng nhập được.
- Chỉ định buddy (người đồng hành) cùng bộ phận, thông báo cho cả team về vai trò này.
- Gửi trước bản mục tiêu thử việc để ứng viên đọc cùng gia đình.

## Ngày 1: ba cuộc gặp, không phải mười

Một buổi với tổng giám đốc hoặc giám đốc (15 phút, về định hướng). Một buổi với trưởng bộ phận về kỳ vọng kết quả. Một buổi với buddy đưa đi ăn trưa. Mọi thứ khác — quy định bảo mật, nội quy — nên đưa vào tài liệu để đọc trong tuần, tránh biến ngày đầu thành buổi học pháp lý.

## Mốc 30 ngày: hiểu việc

- Nắm được quy trình chính của vị trí, hoàn thành một nhiệm vụ nhỏ có sản phẩm thật.
- Họp 1-1 đầu tiên: điều gì đang tốt, điều gì gây cản trở.
- Bài đánh giá nhanh: nhân viên tự chấm mức độ rõ ràng về mục tiêu (thang 5).

## Mốc 60 ngày: làm được việc

- Đảm nhận khối lượng 60–70% chỉ số chính thức.
- Nhận phản hồi từ 2 đồng nghiệp liên quan (peer feedback 3 câu hỏi).
- Trưởng bộ phận ghi nhận tiến bộ bằng văn bản, chỉ rõ khoảng cách còn lại.

## Khi hết thử việc: thông báo kết quả

- Đối chiếu mục tiêu thử việc và kết quả thực tế trước ngày kết thúc thử việc.
- Họp quyết định **đạt hoặc không đạt**, kèm lý do bằng số liệu, và thông báo cho người lao động.
- Đạt thì thực hiện tiếp hợp đồng đã ký, hoặc ký hợp đồng lao động nếu trước đó ký hợp đồng thử việc riêng. Không đạt thì chấm dứt.

Với vị trí thử việc 60 ngày, việc này rơi vào mốc 60 ngày. Với vị trí thử việc 30 ngày, phải làm ngay ở mốc 30 ngày.

## Mốc 90 ngày: nhìn lại sau khi tiếp nhận

- Họp 1-1 về ba tháng đầu: việc đã làm tốt, việc cần hỗ trợ thêm.
- Chốt mục tiêu quý tiếp theo và lộ trình phát triển 6 tháng.
- Khảo sát lại trải nghiệm onboarding để sửa quy trình cho người sau.

## Đo lường onboarding bằng 4 chỉ số

| Chỉ số | Cách lấy | Mục tiêu gợi ý |
| --- | --- | --- |
| Tỷ lệ qua thử việc | Hồ sơ nhân sự | > 90% |
| Điểm rõ ràng vai trò tuần 2 | Khảo sát 5 câu | > 4,2/5 |
| Nghỉ việc trong 6 tháng | Báo cáo biến động | < 8% |
| Thời gian đạt năng suất kỳ vọng | Đánh giá 90 ngày | < 120 ngày |

Các mục tiêu trên là mức tham khảo để bắt đầu. Hãy đo số liệu của công ty bạn trong hai quý rồi đặt lại cho phù hợp.

> Bảng theo dõi onboarding 30–60–90 (mở được bằng Excel) có trong [thư viện mẫu biểu](/tai-nguyen), tải miễn phí.

## Căn cứ pháp lý

- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 24, Điều 25, Điều 27 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)`,
  },
  {
    slug: "phong-van-hanh-vi-bo-12-cau",
    title: "Phỏng vấn hành vi: bộ 12 câu hỏi giúp nhận diện ứng viên 'trả lời hay' nhưng làm kém",
    dek: "Mô hình STAR chỉ đáng tin khi người hỏi biết đào sâu vào chi tiết mà ứng viên không chuẩn bị trước.",
    excerpt:
      "Bộ câu hỏi phỏng vấn theo năng lực cho từng vị trí, cách đọc vị câu trả lời mẫu, kỹ thuật đào sâu và bảng chấm điểm thống nhất để giảm thiên kiến khi tuyển.",
    coverUrl: px(36733334, 1200, 760),
    coverCredit: "Vitaly Gariev / Pexels",
    category: "tuyen-dung",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Đào tạo & Onboarding",
    authorNote: "Biên soạn quy trình tiếp nhận nhân viên mới và biểu mẫu đánh giá cho phòng nhân sự.",
    tags: ["phỏng vấn", "STAR", "đánh giá năng lực"],
    publishedAt: "2026-12-03T08:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 5,
    content: `Ứng viên ngày nay chuẩn bị rất tốt. Họ thuộc công thức STAR và có thể kể một câu chuyện mạch lạc về "tình huống tôi đã cải thiện doanh số". Việc của người phỏng vấn là tìm lớp chi tiết mà một trải nghiệm thật luôn có, còn câu chuyện bịa thì không.

## Nguyên tắc đào sâu

1. Hỏi **cụ thể tên, số, ngày**: "Báo cáo đó anh gửi ngày nào, cho ai?"
2. Hỏi **phần việc của riêng bạn**: "Ai làm phần còn lại?"
3. Hỏi **rào cản thật**: "Kế hoạch ban đầu thất bại ở đâu?"
4. Hỏi **nếu làm lại**: "Bây giờ anh sẽ đổi điều gì?"
5. Im lặng 3 giây sau câu trả lời hay — thông tin thật thường rơi ra ở câu tiếp theo.

## Mười hai câu hỏi theo nhóm năng lực

**Chịu áp lực**
- Kể một tuần bạn phải xử lý ba việc gấp cùng lúc. Bạn quyết định thứ tự thế nào?
- Một lần bạn trễ hạn với khách hàng nội bộ: chuyện gì xảy ra sau đó?

**Tư duy giải quyết vấn đề**
- Mô tả quyết định bạn phải ra khi thiếu 40% dữ liệu.
- Quy trình nào bạn đã xóa bỏ vì nó tốn thời gian mà không tạo giá trị?

**Làm việc nhóm & xung đột**
- Hãy kể mâu thuẫn với đồng nghiệp ngang cấp và cách bạn khép lại nó.
- Một lần bạn bất đồng với cấp trên và vẫn làm theo quyết định cuối cùng.

**Sở hữu kết quả**
- Sai lầm nào trong công việc khiến bạn phải tự sửa bằng ngoài giờ?
- Kết quả nào bạn tự hào nhưng không ai ghi nhận?

**Học hỏi**
- Phản hồi nào bạn ban đầu không đồng ý, sau này thấy đúng?
- Kỹ năng nào bạn tự học trong 6 tháng qua, học bằng cách nào?

**Trung thực & giữ cam kết**
- Kể một lần bạn phải báo tin xấu cho quản lý hoặc khách hàng. Bạn nói gì, vào lúc nào?
- Một cam kết bạn đã không giữ được: bạn xử lý hậu quả ra sao?

## Bảng chấm điểm thống nhất

| Điểm | Ý nghĩa |
| --- | --- |
| 1 | Chưa có bằng chứng |
| 2 | Chỉ nêu tình huống giả định |
| 3 | Chuyện có thật nhưng còn thiếu chi tiết |
| 4 | Chuyện có thật, đủ chi tiết, kết quả đo được |

Mỗi nhóm năng lực có 2 câu nên tối đa **8 điểm**. Trước khi phỏng vấn, chọn 2–3 nhóm cốt lõi cho vị trí. Ứng viên vào vòng sau khi mỗi nhóm cốt lõi đạt **từ 6 điểm** và không có câu nào bị 1 điểm.

## Lưu ý về thông tin của ứng viên

Chỉ hỏi và thu thập thông tin phục vụ việc tuyển dụng, có sự đồng ý của ứng viên. Nếu không tuyển, phải xoá thông tin đã cung cấp, trừ khi hai bên có thoả thuận khác ([khoản 1 Điều 25 Luật Bảo vệ dữ liệu cá nhân](/van-ban-luat#luat-bao-ve-du-lieu-ca-nhan)).

> Thiên kiến lớn nhất trong phỏng vấn không phải ứng viên "nói hay", mà là hai người hỏi chấm cùng câu trả lời theo hai tiêu chí khác nhau. Hãy thống nhất rubric trước khi mở hồ sơ đầu tiên trong ngày.

## Căn cứ pháp lý

- [Luật Bảo vệ dữ liệu cá nhân (91/2025/QH15)](/van-ban-luat#luat-bao-ve-du-lieu-ca-nhan): khoản 1 Điều 25 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/91qh.signed.pdf)`,
  },
  {
    slug: "thang-luong-3p",
    title: "Thang lương 3P cho doanh nghiệp Việt: công thức thiết kế và ví dụ bằng số",
    dek: "Trả theo vị trí, theo năng lực và theo hiệu suất, nhưng bắt đầu từ đâu khi quỹ lương đã căng?",
    excerpt:
      "Hướng dẫn xây dựng hệ thống lương 3P: đánh giá giá trị công việc, khảo sát thị trường, thiết kế dải lương, tỷ lệ cố định – biến phí theo khối và cách truyền thông để tránh sốc lương.",
    coverUrl: px(3861957, 1200, 760),
    coverCredit: "ThisIsEngineering / Pexels",
    category: "quan-tri-nhan-su",
    author: "Chị HR",
    authorRole: "Chuyên gia C&B",
    authorNote: "Thiết kế 126 hệ thống thang lương – khung năng lực – KPI cho doanh nghiệp Việt và doanh nghiệp FDI.",
    tags: ["C&B", "thang lương", "quỹ lương"],
    publishedAt: "2026-11-05T08:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 8,
    content: `3P là viết tắt của **Position** (trả theo giá trị công việc), **Person** (trả theo năng lực người giữ vị trí) và **Performance** (trả theo kết quả). Lỗi nên tránh nhất là làm ngược: bắt đầu từ con số lương mong muốn rồi cắt ghép cho khớp.

## Bước 1 — Đo giá trị công việc

Chấm điểm từng vị trí theo bốn nhóm yếu tố, thang 1000:

| Yếu tố | Trọng số | Nội dung chấm |
| --- | --- | --- |
| Kỹ năng & chuyên môn | 40% | Học vấn, độ phức tạp, kinh nghiệm cần |
| Trách nhiệm | 30% | Quản lý người, quản lý tài sản, ảnh hưởng doanh thu |
| Nỗ lực | 15% | Thể lực, trí lực, áp lực thời gian |
| Điều kiện làm việc | 15% | Môi trường, rủi ro, đi lại |

Kết quả là một **bậc công việc** (job grade) cho từng chức danh, độc lập với tên gọi. Hai chức danh khác tên, ví dụ nhân viên kinh doanh và chuyên viên phân tích, có thể cùng một bậc nếu tổng điểm tương đương.

## Bước 2 — Neo giá thị trường

Chọn phân vị mục tiêu: 50P cho khối vận hành, 65–75P cho khối khan hiếm (kỹ sư dữ liệu, quản lý chuỗi cung ứng), 25–50P cho vị trí dễ tuyển. Dùng dữ liệu khảo sát lương quý và dữ liệu nội bộ của doanh nghiệp cùng ngành, cùng vùng địa lý.

## Bước 3 — Thiết kế dải lương

Một công thức dễ dùng: **min = 0,8 × midpoint; max = 1,25 × midpoint**, trong đó midpoint là mức lương giữa dải. Ba con số độ rộng dải, khoảng cách giữa hai bậc và độ chồng lấn phụ thuộc nhau, không chọn tuỳ ý cả ba. Với độ rộng trên:

- Muốn hai dải liền kề chồng lấn khoảng 40–50%, khoảng cách midpoint phải vào khoảng **28–33%**.
- Nếu chỉ để khoảng cách 12–18%, hai dải chồng lấn tới khoảng 68–79%, lên bậc gần như không thấy khác biệt.

Độ chồng lấn ở đây tính bằng phần trùng nhau chia cho độ rộng của dải thấp hơn.

**Ví dụ minh hoạ**, midpoint bậc 1 là 10 triệu đồng, mỗi bậc cách nhau 30%:

| Bậc | Min | Midpoint | Max | Chồng lấn với bậc kế trên |
| --- | --- | --- | --- | --- |
| 1 | 8,00 triệu | 10,00 triệu | 12,50 triệu | 47% |
| 2 | 10,40 triệu | 13,00 triệu | 16,25 triệu | 47% |
| 3 | 13,52 triệu | 16,90 triệu | 21,13 triệu | 47% |
| 4 | 17,58 triệu | 21,97 triệu | 27,46 triệu | – |

Kiểm tra lại mức min thấp nhất với lương tối thiểu vùng ([Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026)). Doanh nghiệp dưới 100 người nên giữ số bậc vừa phải để dễ quản lý.

## Bước 4 — Chia tỷ lệ cố định và biến phí

Tỷ lệ gợi ý để bắt đầu thảo luận, cần chỉnh theo ngành và cách bán hàng của công ty:

| Khối | Lương cứng | Thưởng hiệu suất | Hoa hồng |
| --- | --- | --- | --- |
| Vận hành, sản xuất | 85% | 15% | – |
| Kinh doanh | 55% | 15% | 30% |
| Quản lý cấp trung | 70% | 30% | – |
| Khối văn phòng | 88% | 12% | – |

## Bước 5 — Xử lý lực lượng hiện hữu

Đây là bước quyết định thành bại. Với người đang nhận lương **trên dải mới**: đóng băng tăng lương cho tới khi thị trường bắt kịp, hoặc chuyển phần vượt sang phụ cấp có thời hạn. Với người **dưới dải**: lên lịch điều chỉnh theo hai đợt, ưu tiên vị trí rủi ro nghỉ việc cao.

Mức lương và phụ cấp đã ghi trong hợp đồng chỉ được đổi khi **hai bên thoả thuận** bằng phụ lục hoặc hợp đồng mới, báo trước ít nhất 3 ngày làm việc ([Điều 33 Bộ luật Lao động](/van-ban-luat#bo-luat-lao-dong-2019)). Doanh nghiệp không tự chuyển một phần lương sang phụ cấp được.

## Bước 6 — Tham khảo ý kiến và công bố

Trước khi áp dụng, doanh nghiệp phải tham khảo ý kiến tổ chức đại diện người lao động (nếu có) và **công bố công khai thang lương, bảng lương tại nơi làm việc** (Điều 93 Bộ luật Lao động). Không phải đăng ký với cơ quan nhà nước.

## Truyền thông như thế nào

Không công bố lương từng người, nhưng công khai **nguyên tắc**: vì sao có dải, làm gì để lên bậc, chu kỳ xét lương khi nào, dữ liệu nào dùng để tham chiếu. Có thể khảo sát một câu trước và sau dự án: "Bạn có hiểu cách mình được trả lương không?" để biết việc truyền thông có hiệu quả hay chưa.

> Sai lầm tốn kém nhất: thiết kế thang lương theo tên chức danh trên hợp đồng cũ mà không rà soát nội dung công việc thực tế. Trước khi ngồi vào bảng tính, hãy dành hai tuần phỏng vấn mẫu 15 người — đó là khoản đầu tư rẻ nhất của cả dự án.

## Căn cứ pháp lý

- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 33, Điều 90, Điều 93, Điều 104 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)
- [Nghị định 399/2026/NĐ-CP](/van-ban-luat#nd-399-2026): Điều 3, Điều 4 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/399_2026_nd-cp_02112026_6-signed.signed.pdf)`,
  },
  {
    slug: "hris-hay-excel",
    title: "HRIS hay Excel: khi nào doanh nghiệp 50 nhân sự nên dừng dùng bảng tính",
    dek: "Không phải quy mô, mà là số lần nhập lại một dữ liệu, sẽ quyết định thời điểm bạn cần hệ thống.",
    excerpt:
      "Tiêu chí chọn thời điểm số hoá hồ sơ nhân sự, so sánh chi phí ẩn của Excel với HRIS, lộ trình triển khai 30 ngày và danh sách tính năng chỉ nên mua khi thật sự dùng.",
    coverUrl: px(12969403, 1200, 760),
    coverCredit: "Atlantic Ambience / Pexels",
    category: "cong-nghe-hr",
    author: "Chị HR",
    authorRole: "Chuyên gia chuyển đổi số nhân sự",
    authorNote: "Triển khai HRIS, hợp đồng điện tử và số hoá hơn 410.000 trang hồ sơ lao động.",
    tags: ["HRIS", "chuyển đổi số", "hồ sơ nhân sự"],
    publishedAt: "2026-11-12T08:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 6,
    content: `Câu hỏi "khi nào nên mua phần mềm nhân sự" thường được trả lời bằng quy mô. Thực tế, quy mô chỉ là triệu chứng. Chúng tôi dùng ba phép thử đơn giản hơn.

## Ba phép thử

**Phép thử trùng lặp.** Một dữ liệu (số CCCD, ngày sinh, bậc lương, mã người phụ thuộc) đang nằm ở mấy nơi? Từ ba chỗ trở lên nghĩa là bạn đã ở ngưỡng nguy hiểm.

**Phép thử truy vấn.** Mất bao lâu để trả lời câu: "Liệt kê lao động có hợp đồng hết hạn trong 60 ngày tới và đang nghỉ thai sản"? Nếu đáp án là "để em lọc file", bạn cần hệ thống.

**Phép thử con người.** Nếu chuyên viên lương nghỉ việc trong 2 tuần, kỳ lương tới có an toàn không? Nếu câu trả lời là "không", tri thức đang nằm trong đầu người chứ không nằm trong quy trình.

## Chi phí ẩn của Excel

| Hạng mục | Cách tự đo trong công ty bạn |
| --- | --- |
| Nhập liệu trùng | Số giờ mỗi tuần dành cho việc chép cùng dữ liệu sang file khác |
| Sai công thức, truy thu | Số tiền phải điều chỉnh lương, bảo hiểm, thuế trong 12 tháng qua |
| Mất dữ liệu khi có người nghỉ | Số ngày để người mới dựng lại file và cách tính |
| Chậm báo cáo cho lãnh đạo | Số ngày từ lúc hỏi đến lúc có số liệu |

Cách so sánh đơn giản: lấy số giờ tiết kiệm mỗi tháng nhân với chi phí một giờ làm việc của phòng nhân sự, cộng khoản phải điều chỉnh do sai sót, rồi đặt cạnh báo giá phần mềm. Nếu phần tiết kiệm lớn hơn phí tháng, đã đến lúc chuyển.

## Lộ trình 30 ngày thực tế

1. **Ngày 1–5:** chuẩn hoá danh mục — phòng ban, chức danh, loại hợp đồng, loại nghỉ phép, kiểu phụ cấp. Đừng làm tắt bước này, vì mọi báo cáo sau đó đều dựa vào danh mục.
2. **Ngày 6–15:** nhập dữ liệu nền và số hoá hồ sơ; đối chiếu chéo giữa bản cứng và bản số.
3. **Ngày 16–25:** bật chấm công và nghỉ phép trước, payroll giữ nguyên kênh cũ. Người dùng làm quen với thao tác duyệt trên điện thoại.
4. **Ngày 26–30:** chuyển payroll, chạy song song kỳ cuối cùng, xuất báo cáo quản trị.

## Chỉ mua những gì bạn sẽ dùng

- **Có giá trị sớm:** hồ sơ nhân viên, chấm công – nghỉ phép, hợp đồng & nhắc hạn, phiếu lương điện tử, báo cáo tuân thủ.
- **Mua sau:** tuyển dụng ATS, đánh giá hiệu suất, đào tạo e-learning, phúc lợi linh hoạt.

Đừng trả tiền cho module mà phòng nhân sự của bạn còn chưa có quy trình để vận hành.

## Dữ liệu nhân sự là dữ liệu cá nhân

Từ 01/01/2026, việc này theo [Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15)](/van-ban-luat#luat-bao-ve-du-lieu-ca-nhan) và [Nghị định 356/2025/NĐ-CP](/van-ban-luat#nd-356-2025). Nghị định 13/2023/NĐ-CP đã hết hiệu lực. Điều 25 của Luật nêu các việc phòng nhân sự phải làm:

- Chỉ yêu cầu ứng viên cung cấp thông tin phục vụ tuyển dụng, và phải có sự đồng ý của họ.
- Xoá thông tin ứng viên nếu không tuyển, trừ khi có thoả thuận khác.
- Lưu dữ liệu người lao động đúng thời hạn theo luật hoặc theo thoả thuận.
- Xoá dữ liệu khi chấm dứt hợp đồng, trừ khi có thoả thuận hoặc pháp luật quy định khác.

> Khi chọn phần mềm, hãy hỏi hai câu: có phân quyền theo từng nhóm dữ liệu không, và có xoá được hồ sơ của một người khi cần không?

## Căn cứ pháp lý

- [Luật Bảo vệ dữ liệu cá nhân (91/2025/QH15)](/van-ban-luat#luat-bao-ve-du-lieu-ca-nhan): Điều 9, Điều 25 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/91qh.signed.pdf)
- [Nghị định 356/2025/NĐ-CP](/van-ban-luat#nd-356-2025): Điều 42 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/356-nd.signed.pdf)`,
  },
  {
    slug: "giu-chan-nhan-su-mua-tet",
    title: "Giữ chân nhân sự trước và sau Tết: 8 biện pháp chi phí thấp, đo được kết quả",
    dek: "Sau khi nhận thưởng Tết là lúc nhiều người cân nhắc đổi việc. Muốn giữ người, nên bắt đầu từ quý IV.",
    excerpt:
      "Kế hoạch giữ người cho mùa cao điểm: timeline hành động theo tuần, cách dùng thưởng Tết như công cụ gắn kết, chương trình linh hoạt và kịch bản phỏng vấn giữ chân.",
    coverUrl: px(4344860, 1200, 760),
    coverCredit: "Edmond Dantès / Pexels",
    category: "van-hoa-doanh-nghiep",
    author: "Chị HR",
    authorRole: "HRBP cấp cao",
    authorNote: "Phụ trách chương trình giữ chân nhân tài và truyền thông chính sách cho khối bán lẻ, sản xuất.",
    tags: ["giữ chân nhân tài", "thưởng Tết", "nghỉ việc"],
    publishedAt: "2026-12-08T07:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 5,
    content: `Quyết định nghỉ việc sau Tết thường được cân nhắc từ nhiều tuần trước đó. Muốn giảm nghỉ việc quý I, doanh nghiệp nên hành động từ quý IV. Để biết công ty mình có cao điểm này hay không, hãy đếm số đơn xin nghỉ theo từng tháng trong hai năm gần nhất.

## Timeline khuyến nghị

- **Tháng 11:** rà soát nhóm rủi ro cao (top performer, vị trí khan hiếm, người có lương dưới dải).
- **Tháng 12:** công bố nguyên tắc thưởng Tết, tổ chức gặp 1-1 với 20% nhân sự quan trọng.
- **Trước Tết** (mùng 1 Tết Đinh Mùi là 06/02/2027): chi thưởng đúng hạn, tổ chức tất niên, chốt danh sách ca trực.
- **Ngay sau kỳ nghỉ:** gặp mặt tân niên, theo dõi ai quay lại đúng hạn.
- **Tháng 2–3:** phỏng vấn nghỉ việc chuyên sâu, điều chỉnh ngay những điểm được nêu nhiều nhất.

Thời điểm Tết đổi theo từng năm, hãy dời các mốc trên theo lịch nghỉ thực tế.

## Tám biện pháp chi phí thấp

1. **Công thức thưởng Tết minh bạch.** Luật không bắt buộc có lương tháng 13. Thưởng theo kết quả kinh doanh và mức độ hoàn thành công việc; quy chế thưởng do doanh nghiệp quyết định và phải **công bố công khai** sau khi tham khảo ý kiến tổ chức đại diện người lao động, nếu có ([Điều 104 Bộ luật Lao động](/van-ban-luat#bo-luat-lao-dong-2019)). Hãy công bố công thức, không công bố con số từng người.
2. **Tạm ứng trước Tết.** Cho phép ứng 50% thưởng. Dòng tiền cá nhân là lý do thật phía sau nhiều quyết định nghỉ.
3. **Nghỉ phép linh hoạt tuần cận Tết.** Đổi lại bằng cam kết trực sau Tết — chi phí gần bằng 0, tác động rất lớn.
4. **Tăng ca có chọn lọc.** Công khai mức trả: ít nhất 150% ngày thường, 200% ngày nghỉ hằng tuần, 300% ngày lễ, Tết (Điều 98), chưa kể tiền lương ngày lễ với người hưởng lương ngày. Tổng giờ làm thêm không quá 40 giờ/tháng và 200 giờ/năm, một số trường hợp được đến 300 giờ/năm (Điều 107).
5. **Quà tặng theo nhu cầu.** Khảo sát nhanh 3 lựa chọn thay vì mua chung một loại hộp quà.
6. **Lộ trình lên chức rõ ràng.** Một quyết định nâng bậc có giá trị giữ chân gấp nhiều lần cùng khoản tiền trả thành phụ cấp không tên.
7. **Buddy cho người mới.** Đặc biệt với lao động nhập cư, mối quan hệ xã hội là yếu tố giữ việc mạnh nhất.
8. **Phỏng vấn giữ chân, không chỉ phỏng vấn nghỉ việc.** 30 phút với người đang cân nhắc rời đi rẻ hơn rất nhiều chi phí tuyển và đào tạo lại.

## Đo lường bằng hai con số

- Tỷ lệ nghỉ việc tự nguyện trong 90 ngày sau Tết, tính theo bộ phận.
- Tỷ lệ quay lại làm việc đúng hạn sau kỳ nghỉ.

Khi chỉ số thứ hai giảm ở một ca sản xuất cụ thể, vấn đề thường thuộc về tổ trưởng chứ không thuộc về chính sách công ty.

> Bắt đầu buổi 1-1 bằng ba câu: điều gì khiến bạn muốn ở lại, điều gì khiến bạn nghĩ đến việc rời đi, và tôi có thể thay đổi điều gì trong tháng này? Doanh nghiệp dùng gói HR-as-a-Service được chúng tôi chạy mô phỏng tác động ngân sách miễn phí mỗi cuối năm.

## Căn cứ pháp lý

- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 98, Điều 104, Điều 107, Điều 112 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)`,
  },
  {
    slug: "hop-dong-lao-dong-dien-tu",
    title: "Hợp đồng lao động điện tử từ 2027: điều kiện để có giá trị và hồ sơ cần lưu",
    dek: "Từ 01/01/2027, ký chỉ bằng mã OTP không còn đủ. Cần chữ ký số, dấu thời gian và nhà cung cấp eContract đủ điều kiện.",
    excerpt:
      "Hướng dẫn ký hợp đồng lao động điện tử theo Nghị định 337/2025 và Nghị quyết 44/2026: điều kiện của hai bên, vai trò nhà cung cấp eContract, mã ID của hợp đồng, xử lý hợp đồng ký trước đó và hồ sơ cần lưu.",
    coverUrl: px(18848927, 1200, 760),
    coverCredit: "Resume Genius / Pexels",
    category: "cong-nghe-hr",
    author: "Chị HR",
    authorRole: "Chuyên gia chuyển đổi số nhân sự",
    authorNote: "Triển khai HRIS, hợp đồng điện tử và số hoá hơn 410.000 trang hồ sơ lao động.",
    tags: ["hợp đồng điện tử", "chữ ký số", "hồ sơ nhân sự"],
    publishedAt: "2026-10-22T08:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 5,
    content: `[Điều 14 Bộ luật Lao động 2019](/van-ban-luat#bo-luat-lao-dong-2019) công nhận hợp đồng lao động giao kết bằng phương tiện điện tử có giá trị như hợp đồng bằng văn bản. Cách ký được quy định cụ thể tại [Nghị định 337/2025/NĐ-CP](/van-ban-luat#nd-337-2025).

Theo [Nghị quyết 44/2026/NQ-CP](/van-ban-luat#nq-44-2026), **từ ngày 01/01/2027** mọi hợp đồng lao động điện tử ký mới phải đáp ứng đủ điều kiện và phương thức tại Điều 6 Nghị định 337/2025/NĐ-CP. Giai đoạn chuyển tiếp cho các nhà cung cấp chưa kết nối đã hết vào 31/12/2026.

Doanh nghiệp không bắt buộc phải ký điện tử. Hợp đồng giấy vẫn có giá trị.

## Bốn điều kiện để hợp đồng có giá trị

1. **Ký qua hệ thống eContract đủ điều kiện.** Nhà cung cấp phải có giấy phép kinh doanh dịch vụ tin cậy, loại dịch vụ chứng thực thông điệp dữ liệu (khoản 3 Điều 6). Bộ Nội vụ công bố danh sách nhà cung cấp đang kết nối ([Điều 21 Thông tư 08/2026/TT-BNV](/van-ban-luat#tt-08-2026-bnv)).
2. **Xác thực đúng người ký** bằng giấy tờ tuỳ thân hoặc tài khoản định danh điện tử mức độ 2 (khoản 2 Điều 6).
3. **Hai bên đều có chữ ký số và dấu thời gian** (điểm c khoản 2 Điều 6). Người lao động cũng cần chữ ký số.
4. **Hợp đồng được gắn mã ID.** Trong 24 giờ từ khi bên cuối cùng ký, nhà cung cấp phải gửi hợp đồng về Nền tảng hợp đồng lao động điện tử để gắn ID (khoản 4 Điều 6).

Hợp đồng có hiệu lực từ thời điểm bên sau cùng ký số, có dấu thời gian và chứng thực của nhà cung cấp, trừ khi hai bên thoả thuận khác (Điều 7).

## Ký bằng OTP có được không?

Mã OTP chỉ xác nhận người đang giữ số điện thoại. Mã này không thay được chữ ký số và dấu thời gian mà Điều 6 yêu cầu.

| Tiêu chí | Chữ ký số qua eContract | Chỉ xác nhận bằng OTP |
| --- | --- | --- |
| Đáp ứng Điều 6 Nghị định 337/2025 | Có, nếu đủ bốn điều kiện trên | Không |
| Được gắn mã ID | Có | Không |
| Nên dùng cho | Hợp đồng, phụ lục hợp đồng lao động | Xác nhận đã đọc thông báo nội bộ |

Với lao động thời vụ chưa có chữ ký số, phương án đơn giản nhất là **ký hợp đồng giấy** rồi số hoá để quản lý.

## Hợp đồng điện tử đã ký trước đây

- **Ký trước 01/01/2026** và còn hiệu lực: tiếp tục thực hiện đến hết thời hạn hợp đồng (Điều 29 Nghị định 337/2025/NĐ-CP).
- **Ký từ 01/7/2026 đến 31/12/2026** qua nhà cung cấp đang chờ kết nối: có giá trị như hợp đồng giấy đến hết thời hạn hợp đồng (Điều 1 Nghị quyết 44/2026/NQ-CP).
- **Muốn chuyển hợp đồng giấy sang điện tử:** người có thẩm quyền của doanh nghiệp ký số xác nhận, và bản chuyển đổi phải được gắn ID (Điều 8 Nghị định 337/2025/NĐ-CP).

## Bộ hồ sơ cần lưu cho mỗi lao động

- Hợp đồng điện tử gốc kèm chữ ký số, dấu thời gian, chứng thực của nhà cung cấp và mã ID
- Phụ lục hợp đồng, thông báo tạm hoãn, thông báo chấm dứt. Các văn bản này dùng cùng mã ID với hợp đồng (Điều 6 Thông tư 08/2026/TT-BNV)
- Thông tin về việc xử lý dữ liệu cá nhân của người lao động theo [Luật Bảo vệ dữ liệu cá nhân](/van-ban-luat#luat-bao-ve-du-lieu-ca-nhan)
- Biên bản bàn giao tài sản, cam kết bảo mật nếu có

## Quy trình ký gọn cho nhiều lao động

1. Chuẩn hoá mẫu hợp đồng đủ nội dung theo Điều 21 Bộ luật Lao động.
2. Kiểm tra nhà cung cấp eContract có trong danh sách Bộ Nội vụ công bố.
3. Thu thập thông tin định danh và hướng dẫn người lao động đăng ký chữ ký số trước ngày ký.
4. Gửi hợp đồng, các bên ký số, hệ thống gắn dấu thời gian và chứng thực.
5. Kiểm tra mã ID đã về, rồi lưu bản gốc điện tử vào hồ sơ từng người.

> File PDF tải về không đủ để chứng minh việc ký. Hãy yêu cầu nhà cung cấp cho xuất cả gói gồm chữ ký số, dấu thời gian, chứng thực và mã ID.

## Căn cứ pháp lý

- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 14, Điều 21 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)
- [Nghị định 337/2025/NĐ-CP](/van-ban-luat#nd-337-2025): Điều 6, Điều 7, Điều 8, Điều 28, Điều 29 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/337-cp.signed.pdf)
- [Nghị quyết 44/2026/NQ-CP](/van-ban-luat#nq-44-2026): Điều 1 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/44_2026_nq-cp_30102026_1-signed.signed.pdf)
- [Thông tư 08/2026/TT-BNV](/van-ban-luat#tt-08-2026-bnv): Điều 6, Điều 21 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/08-bnv.pdf)
- [Luật Giao dịch điện tử (20/2023/QH15)](/van-ban-luat#luat-giao-dich-dien-tu): chữ ký số, dịch vụ tin cậy – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2023/8/luat20-2023-qh15..pdf)
- [Luật Bảo vệ dữ liệu cá nhân (91/2025/QH15)](/van-ban-luat#luat-bao-ve-du-lieu-ca-nhan): Điều 25 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/91qh.signed.pdf)`,
  },
  {
    slug: "nghi-phep-nam-chua-dung",
    title: "Nghỉ phép năm chưa dùng: cho cộng dồn, chi trả hay bắt nghỉ?",
    dek: "Khi người lao động thôi việc, doanh nghiệp phải trả tiền ngày phép chưa nghỉ. Khi còn làm việc thì có ba cách xử lý.",
    excerpt:
      "Quy định về nghỉ phép năm theo Điều 113–114 Bộ luật Lao động, xử lý ngày phép chưa nghỉ cuối năm, cách thiết kế chính sách phép hợp lý và bảng theo dõi phép tự động.",
    coverUrl: px(7845062, 1200, 760),
    coverCredit: "Pexels",
    category: "quan-tri-nhan-su",
    author: "Chị HR",
    authorRole: "Chuyên gia C&B",
    authorNote: "Thiết kế 126 hệ thống thang lương – khung năng lực – KPI cho doanh nghiệp Việt và doanh nghiệp FDI.",
    tags: ["nghỉ phép năm", "phúc lợi", "quy chế nội bộ"],
    publishedAt: "2026-10-15T08:00:00+07:00",
    updatedAt: "2027-01-01T16:00:00+07:00",
    readingMinutes: 5,
    content: `Người làm đủ 12 tháng được nghỉ phép năm hưởng nguyên lương **12 ngày** trong điều kiện bình thường, **14 ngày** với lao động chưa thành niên, lao động là người khuyết tật hoặc nghề nặng nhọc, độc hại, nguy hiểm, và **16 ngày** với nghề đặc biệt nặng nhọc, độc hại, nguy hiểm ([khoản 1 Điều 113 Bộ luật Lao động](/van-ban-luat#bo-luat-lao-dong-2019)). Cứ đủ 5 năm làm cho một nơi thì được thêm 1 ngày (Điều 114). Người làm chưa đủ 12 tháng được tính theo tỷ lệ số tháng làm việc.

## Khi nào bắt buộc trả tiền ngày phép?

**Khi thôi việc hoặc mất việc làm.** Người chưa nghỉ hoặc chưa nghỉ hết phép năm phải được thanh toán tiền lương cho những ngày chưa nghỉ (khoản 3 Điều 113). Quy chế công ty không được bỏ quyền này. Tiền lương để tính là lương theo hợp đồng của tháng liền kề trước tháng thôi việc (khoản 3 Điều 67 [Nghị định 145/2020/NĐ-CP](/van-ban-luat#nd-145-2020)).

**Khi vẫn đang làm việc.** Luật không buộc trả tiền cho ngày phép còn dư cuối năm. Doanh nghiệp xử lý theo hợp đồng, thoả ước hoặc quy chế. Nhưng doanh nghiệp có trách nhiệm quy định lịch nghỉ sau khi tham khảo ý kiến người lao động và phải báo trước cho họ biết. Hai bên cũng có thể thoả thuận nghỉ nhiều lần hoặc **gộp tối đa 3 năm một lần** (khoản 4 Điều 113).

## Ba cách xử lý ngày phép tồn khi còn làm việc

| Cách | Ưu điểm | Nhược điểm | Chi phí |
| --- | --- | --- | --- |
| Chi trả ngày chưa nghỉ | Rõ ràng, ít khiếu nại | Phát sinh chi phí, cần dự phòng | Theo mức ghi trong quy chế |
| Chuyển sang năm sau | Linh hoạt, người lao động chủ động | Phải theo dõi chặt | Lương ngày phép khi nghỉ |
| Xếp lịch nghỉ trước khi hết năm | Người lao động được nghỉ thật | Khó với sản xuất theo mùa vụ | Lương ngày phép khi nghỉ |

## Lưu ý về thuế

Tiền trả cho ngày phép không nghỉ được miễn thuế TNCN khi đúng điều kiện và mức tại khoản 3 Điều 113 Bộ luật Lao động, tức trường hợp thôi việc, mất việc làm. Phần vượt mức quy định phải tính vào thu nhập chịu thuế (Điều 26 [Nghị định 253/2026/NĐ-CP](/van-ban-luat#nd-253-2026)). Nếu chi trả phép tồn cho người vẫn đang làm việc, hãy kiểm tra nghĩa vụ thuế trước khi chi.

## Viết chính sách phép cho rõ ràng

- Ghi hạn mức chuyển sang năm sau, thời điểm chốt và cách xử lý ngày đã nghỉ vượt số phép.
- Ghi rõ việc thanh toán ngày phép chưa nghỉ khi thôi việc.
- Phân biệt phép năm, phép thâm niên, nghỉ việc riêng có lương và nghỉ không lương.
- Quy định thời gian đăng ký trước, kèm cách xử lý trường hợp khẩn cấp.
- Cho trưởng bộ phận xem tỷ lệ sử dụng phép của nhóm để xếp lịch sớm.

## Cách ước tính chi phí

Ví dụ công ty 100 người, lương bình quân 12 triệu đồng, trung bình còn 2,4 ngày phép mỗi người, tháng có 25 ngày công:

100 × 2,4 × (12.000.000 ÷ 25) = **115.200.000 đồng**.

Thay số của công ty bạn vào công thức trên để biết cần dự phòng bao nhiêu. Bảng theo dõi phép có sẵn trong [thư viện mẫu biểu](/tai-nguyen).

> Nên chốt số phép còn lại với từng người vào đầu quý IV. Lúc đó vẫn đủ thời gian xếp lịch nghỉ.

## Căn cứ pháp lý

- [Bộ luật Lao động 2019 (45/2019/QH14)](/van-ban-luat#bo-luat-lao-dong-2019): Điều 113, Điều 114 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2019/12/45.signed.pdf)
- [Nghị định 145/2020/NĐ-CP](/van-ban-luat#nd-145-2020): Điều 66, Điều 67 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/12/145.signed.pdf)
- [Nghị định 253/2026/NĐ-CP](/van-ban-luat#nd-253-2026): Điều 26 – [tải PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/253m-ndcp.signed.pdf)`,
  },
];

export const jobsSeed = [
  {
    slug: "truong-phong-hcns",
    title: "Trưởng phòng Hành chính – Nhân sự",
    department: "Nhân sự",
    location: "Hà Nội",
    level: "Quản lý cấp phòng",
    salaryMin: 35000000,
    salaryMax: 55000000,
    employmentType: "Chính thức",
    summary:
      "Điều hành toàn bộ hoạt động nhân sự cho khối văn phòng 180 người và hệ thống chi nhánh, trực tiếp báo cáo Tổng giám đốc.",
    responsibilities: [
      "Xây dựng và kiểm soát quỹ lương, kế hoạch tuyển dụng quý",
      "Hoàn thiện hệ thống đánh giá, khung năng lực và chính sách phúc lợi",
      "Quản trị rủi ro pháp lý lao động, làm việc với cơ quan quản lý nhà nước",
      "Đào tạo và phát triển đội ngũ 6 nhân sự phòng HCNS",
    ],
    requirements: [
      "Tối thiểu 5 năm ở vị trí tương đương, từng làm doanh nghiệp từ 200 lao động",
      "Nắm chắc Bộ luật Lao động, Luật BHXH, thuế TNCN",
      "Tiếng Anh đọc hiểu văn bản chuyên ngành, giao tiếp tốt",
      "Thành thạo ít nhất một hệ thống HRIS",
    ],
    perks: ["Thưởng hiệu suất 2–3 tháng lương", "Bảo hiểm sức khỏe cao cấp", "Lộ trình lên Giám đốc Nhân sự"],
    postedAt: "2026-12-18T09:00:00+07:00",
    closingAt: "2027-02-28T23:59:00+07:00",
  },
  {
    slug: "chuyen-vien-cong-loi",
    title: "Chuyên viên C&B (Tiền lương & Phúc lợi)",
    department: "Nhân sự",
    location: "TP. Hồ Chí Minh",
    level: "Chuyên viên",
    salaryMin: 20000000,
    salaryMax: 30000000,
    employmentType: "Chính thức",
    summary:
      "Phụ trách vận hành bảng lương cho 600 lao động khối bán lẻ, tính OT, thưởng kinh doanh và kê khai bảo hiểm.",
    responsibilities: [
      "Đối chiếu chấm công, tính lương hằng tháng cho 600 nhân sự",
      "Kê khai BHXH, BHYT, BHTN, quyết toán thuế TNCN",
      "Rà soát và đề xuất điều chỉnh thang lương theo vùng",
      "Giải đáp khiếu nại lương, soạn phụ lục hợp đồng",
    ],
    requirements: [
      "2–4 năm kinh nghiệm payroll, đã làm doanh nghiệp trên 300 lao động",
      "Thành thạo Excel nâng cao; biết 1Office/Base/Bratus là lợi thế",
      "Cẩn trọng, chịu được áp lực theo kỳ chốt số",
    ],
    perks: ["Phép năm 14 ngày", "Xét tăng lương 2 lần/năm", "Hỗ trợ ăn trưa 730.000đ"],
    postedAt: "2026-12-26T09:00:00+07:00",
    closingAt: "2027-02-15T23:59:00+07:00",
  },
  {
    slug: "chuyen-vien-tuy-dung-it",
    title: "Chuyên viên Tuyển dụng Công nghệ (IT Recruiter)",
    department: "Tuyển dụng",
    location: "Hà Nội / Hybrid",
    level: "Chuyên viên cao cấp",
    salaryMin: 22000000,
    salaryMax: 38000000,
    employmentType: "Chính thức",
    summary:
      "Tìm kiếm kỹ sư backend, data, DevOps cho khách hàng doanh nghiệp; quản lý pipeline từ nguồn ứng viên đến nhận việc.",
    responsibilities: [
      "Phụ trách trung bình 6 vị trí công nghệ cùng lúc",
      "Chủ động tìm nguồn trên LinkedIn, GitHub, cộng đồng kỹ thuật",
      "Phỏng vấn vòng 1, viết báo cáo đánh giá ứng viên",
      "Chăm sóc kho ứng viên và xây dựng thương hiệu tuyển dụng",
    ],
    requirements: [
      "Từ 2 năm headhunt hoặc in-house recruiter mảng IT",
      "Hiểu các vị trí kỹ thuật: framework, hệ thống, quy trình phát triển",
      "Kỹ năng thương lượng offer và quản lý kỳ vọng",
    ],
    perks: ["Lương theo hiệu suất không trần", "Cấp laptop", "Nghỉ thứ Sáu linh hoạt"],
    postedAt: "2026-12-28T09:00:00+07:00",
    closingAt: "2027-03-10T23:59:00+07:00",
  },
  {
    slug: "chuyen-vien-cong-tac-xa-hoi",
    title: "Chuyên viên Quan hệ lao động & Pháp chế nhân sự",
    department: "Pháp chế",
    location: "Bình Dương",
    level: "Chuyên viên cao cấp",
    salaryMin: 25000000,
    salaryMax: 40000000,
    employmentType: "Chính thức",
    summary:
      "Làm việc với công đoàn cơ sở và quản lý nhà nước cho nhà máy 1.200 lao động; xử lý kỷ luật, tranh chấp và nội quy lao động.",
    responsibilities: [
      "Soạn và rà soát nội quy lao động, thoả ước tập thể, quy chế",
      "Tham gia đối thoại định kỳ và hoà giải tranh chấp",
      "Đào tạo quản lý tổ/ nhóm về trình tự xử lý kỷ luật",
      "Cập nhật văn bản mới và đề xuất điều chỉnh chính sách",
    ],
    requirements: [
      "Tốt nghiệp Luật, từ 4 năm kinh nghiệm quan hệ lao động",
      "Từng xử lý hồ sơ thanh tra hoặc tố tụng lao động",
      "Kỹ năng viết văn bản và đàm phán",
    ],
    perks: ["Nhà ở ca trực miễn phí", "Bảo hiểm sức khỏe gia đình", "Thưởng thâm niên"],
    postedAt: "2026-12-12T09:00:00+07:00",
    closingAt: "2027-02-20T23:59:00+07:00",
  },
  {
    slug: "hrbp-khi-sales",
    title: "HR Business Partner khối Kinh doanh",
    department: "Nhân sự",
    location: "Đà Nẵng",
    level: "Quản lý",
    salaryMin: 30000000,
    salaryMax: 48000000,
    employmentType: "Chính thức",
    summary:
      "Đối tác nhân sự của khối bán hàng 12 tỉnh miền Trung: tổ chức nhân sự, chính sách thưởng và phát triển quản lý khu vực.",
    responsibilities: [
      "Đồng hành cùng Giám đốc vùng trong quyết định nhân sự",
      "Thiết kế và vận hành chính sách hoa hồng, thi đua",
      "Đánh giá kế nhiệm, đào tạo quản lý cấp trung",
      "Phân tích biến động và đề xuất biện pháp giữ chân",
    ],
    requirements: [
      "Từ 5 năm HR, trong đó 2 năm phụ trách khối kinh doanh",
      "Thành thạo phân tích dữ liệu nhân sự",
      "Sẵn sàng công tác 30% thời gian",
    ],
    perks: ["Xe công tác", "Thưởng theo doanh thu vùng", "Lộ trình HR Director"],
    postedAt: "2026-12-30T09:00:00+07:00",
    closingAt: "2027-03-01T23:59:00+07:00",
  },
  {
    slug: "thuc-tap-sinh-nhan-su",
    title: "Thực tập sinh Tuyển dụng & Truyền thông nội bộ",
    department: "Tuyển dụng",
    location: "Hà Nội",
    level: "Thực tập sinh",
    salaryMin: 4000000,
    salaryMax: 6000000,
    employmentType: "Thực tập có hưởng lương",
    summary:
      "Tham gia đăng tin, lọc hồ sơ, gọi phỏng vấn và sản xuất nội dung trang tuyển dụng. Có người hướng dẫn kèm 1-1 hằng tuần.",
    responsibilities: [
      "Đăng và tối ưu tin tuyển dụng trên các kênh",
      "Sơ lọc hồ sơ, sắp xếp lịch phỏng vấn",
      "Viết bài truyền thông nội bộ, chuẩn bị sự kiện",
      "Tổng hợp dữ liệu tuyển dụng hằng tuần",
    ],
    requirements: [
      "Sinh viên năm cuối hoặc mới tốt nghiệp ngành Nhân lực, Luật, Kinh tế",
      "Viết tiếng Việt tốt, chủ động, cẩn thận",
      "Cam kết tối thiểu 4 buổi/tuần trong 3 tháng",
    ],
    perks: ["Xét tuyển chính thức sau thực tập", "Được đào tạo phỏng vấn STAR", "Hỗ trợ dấu thực tập"],
    postedAt: "2026-12-29T09:00:00+07:00",
    closingAt: "2027-02-10T23:59:00+07:00",
  },
];
