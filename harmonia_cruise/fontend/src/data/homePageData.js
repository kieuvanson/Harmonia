import cruiseAngle from '../../images/cruise-angle.webp';
import cruiseDeck from '../../images/cruise-deck.webp';
import cruiseProfile from '../../images/cruise-profile.webp';
import cruiseSide from '../../images/cruise-side.webp';
import heroMobileSide from '../../images/hero-mobile-side.webp';
import yachtInteriorDining from '../../images/yacht-interior-dining.jpg';
import yachtInteriorLounge from '../../images/yacht-interior-lounge.jpg';
import yachtInteriorSuite from '../../images/yacht-interior-suite.jpg';
import yachtInteriorSundeck from '../../images/yacht-interior-sundeck.jpg';
import yachtServiceChef from '../../images/yacht-service-chef.jpg';
import yachtServiceWellness from '../../images/yacht-service-wellness.jpg';
import yachtServiceWine from '../../images/yacht-service-wine.jpg';

export const specifications = [
  ['Chiều dài', '38.5 m'],
  ['Sức chứa', '12 khách · 5 cabin'],
  ['Tầm hoạt động', '650 hải lý'],
  ['Năm đóng', '2025']
];

export const onboardServices = [
  { title: 'Thực đơn đầu bếp riêng', image: yachtServiceChef },
  { title: 'Rượu vang tuyển chọn', image: yachtServiceWine },
  { title: 'Hoạt động tĩnh dưỡng trên boong', image: yachtServiceWellness }
];

export const yachts = [
  {
    slug: 'harmonia',
    name: 'Harmonia',
    image: cruiseProfile,
    mobileImage: heroMobileSide,
    description: 'Du thuyền 38,5 m dành cho những chuyến đi riêng tư trên vịnh Hạ Long.',
    detail: 'Harmonia là con tàu duy nhất của chúng tôi, được vận hành tại vịnh Hạ Long từ năm 2025. Với 5 cabin cho tối đa 12 khách, thuyền trưởng và phi hành đoàn riêng, mỗi chuyến đi đều được sắp xếp theo đúng nhịp của khách: bạn đi đâu, ở lại bao lâu và dùng bữa gì đều do bạn chọn.',
    specifications,
    interior: [
      { title: 'Boong tắm nắng riêng tư', image: yachtInteriorSundeck },
      { title: 'Phòng khách nhìn toàn cảnh', image: yachtInteriorLounge },
      { title: 'Nội thất gỗ ấm', image: yachtInteriorSuite },
      { title: 'Boong sau cho bữa tối riêng', image: yachtInteriorDining }
    ],
    services: onboardServices,
    gallery: [cruiseProfile, cruiseSide, cruiseDeck, cruiseAngle]
  }
];

export function getYachtBySlug(slug) {
  return yachts.find((yacht) => yacht.slug === slug);
}

/** Bảng giá tham khảo — chỉnh sửa tại đây khi có bảng giá chính thức. */
export const pricingPackages = [
  {
    id: 'hour',
    name: 'Theo giờ',
    price: '3.500.000đ/giờ',
    priceNote: 'Tối thiểu 2 giờ',
    description: 'Linh hoạt cho những buổi hẹn ngắn: đón khách, chèo thuyền mộc, ngắm hoàng hôn.',
    featured: false
  },
  {
    id: 'day',
    name: 'Theo ngày',
    price: '22.000.000đ/ngày',
    priceNote: '8 giờ trên tàu',
    description: 'Lựa chọn phổ biến nhất. Kèm thuyền trưởng, đầu bếp và phục vụ riêng trong suốt ngày.',
    featured: true
  },
  {
    id: 'week',
    name: 'Theo tuần',
    price: '145.000.000đ/tuần',
    priceNote: '7 ngày · 6 đêm',
    description: 'Dành cho kỳ nghỉ dài hơn, có thời gian khám phá nhiều tuyến và ở lại qua đêm.',
    featured: false
  }
];

export const charterInclusions = [
  'Thuyền trưởng và phi hành đoàn riêng',
  'Đầu bếp và thực đơn theo yêu cầu',
  'Nước uống, trà và trái cây trên tàu',
  'Dụng cụ đi bộ, áo phao và đồ dùng cho trẻ',
  'Wi-Fi và thiết bị chống nước'
];

export const charterExclusions = [
  'Vé tham quan và phí vào cảng',
  'Đồ uống có cồn và rượu vang theo thực đơn',
  'Phí tip cho thuyền trưởng và phi hành đoàn',
  'Chi phí di chuyển ra sân bay và khách sạn'
];

export const itineraries = [
  {
    id: 'halong-classic',
    name: 'Vịnh Hạ Long cổ điển',
    duration: '2 giờ',
    price: '7.000.000đ',
    description: 'Đi qua các đảo đá kỳ vĩ như Hòn Trưng, Hòn Kẹp và dừng lại ở bãi tắm biển Sơn Tâm.',
    highlights: ['Hòn Trưng', 'Bãi Sơn Tâm', 'Bến đò Cửa Vạn']
  },
  {
    id: 'halong-hangmua',
    name: 'Vịnh Hạ Long & Hang Múa',
    duration: '4 giờ',
    price: '14.000.000đ',
    description: 'Tuyến đầy đủ trong ngày qua các hang lớn, điểm lưu trú của người địa phương và bãi biển yên tĩnh.',
    highlights: ['Hang Múa', 'Hang Sung Sớm', 'Bãi Cù Dinh']
  },
  {
    id: 'lanha',
    name: 'Lan Hạ & Bãi Cháy',
    duration: '6 giờ',
    price: '21.000.000đ',
    description: 'Vịnh Lan Hạ với vùng biển đẹp nhất Hạ Long, phù hợp cho đoàn tàu lớn và tiệc riêng.',
    highlights: ['Vịnh Lan Hạ', 'Bãi Vạn', 'Cùng Cô Đảo']
  },
  {
    id: 'baitu-long',
    name: 'Bái Tử Long nguyên đất',
    duration: 'Một ngày',
    price: '22.000.000đ',
    description: 'Vùng biển hoang sơ ít du khách, những bãi tắm cát trắng và rừng ngập mặn chưa có dấu vết phát triển.',
    highlights: ['Bãi Cầu Mây', 'Rừng ngập mặn', 'Đảo Thanh Lương']
  }
];

export const charterSteps = [
  {
    number: '01',
    icon: 'route',
    title: 'Chọn tuyến và thời lượng',
    description: 'Hạ Long, Lan Hạ hay Bái Tử Long. 2 giờ, một ngày hay cả tuần — bạn chọn nhịp của mình.'
  },
  {
    number: '02',
    icon: 'group',
    title: 'Xác nhận số khách',
    description: 'Tối đa 12 khách với 5 cabin riêng tư, phù hợp cho gia đình, nhóm bạn và đoàn công ty.'
  },
  {
    number: '03',
    icon: 'restaurant',
    title: 'Cá nhân hóa thực đơn',
    description: 'Đầu bếp riêng nấu theo khẩu vị và chế độ ăn của bạn, rượu vang tuyển chọn phục vụ trên boong.'
  },
  {
    number: '04',
    icon: 'sailing',
    title: 'Đón tại bến cảng riêng',
    description: 'Thuyền trưởng đón tận nơi tại bến Bãi Cháy và bắt đầu chuyến đi trong vắt.'
  }
];
