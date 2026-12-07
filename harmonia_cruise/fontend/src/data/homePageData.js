import cruiseAngle from '../../images/cruise-angle.webp';
import cruiseDeck from '../../images/cruise-deck.webp';
import cruiseProfile from '../../images/cruise-profile.webp';
import cruiseSide from '../../images/cruise-side.webp';
import heroMobileAngle from '../../images/hero-mobile-angle.webp';
import heroMobileDeck from '../../images/hero-mobile-deck.webp';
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
  ['Năm đóng', '2025'],
  ['Tình trạng', 'Liên hệ']
];

const onboardServices = [
  { title: 'Thực đơn đầu bếp riêng', image: yachtServiceChef },
  { title: 'Rượu vang tuyển chọn', image: yachtServiceWine },
  { title: 'Hoạt động tĩnh dưỡng trên boong', image: yachtServiceWellness }
];

export const yachts = [
  {
    slug: 'harmonia-32',
    name: 'Harmonia 32',
    image: cruiseProfile,
    mobileImage: heroMobileSide,
    description: 'Phiên bản tinh gọn dành cho những chuyến du ngoạn gia đình riêng tư.',
    detail: 'Một không gian riêng tư được cân chỉnh cho những ngày trôi chậm trên mặt nước. Harmonia 32 kết hợp đường nét thanh lịch, nội thất gỗ ấm và boong mở cho những buổi chiều ngắm hoàng hôn.',
    specifications: [
      ['Chiều dài', '32 m'],
      ['Sức chứa', '10 khách · 4 cabin'],
      ['Tầm hoạt động', '450 hải lý'],
      ['Tình trạng', 'Đặt đóng theo yêu cầu']
    ],
    interior: [
      { title: 'Boong tắm nắng riêng tư', image: yachtInteriorSundeck },
      { title: 'Phòng khách nhìn toàn cảnh', image: yachtInteriorLounge },
      { title: 'Nội thất gỗ ấm', image: yachtInteriorSuite }
    ],
    services: onboardServices,
    gallery: [cruiseProfile, cruiseSide, cruiseDeck, cruiseAngle]
  },
  {
    slug: 'harmonia-38',
    name: 'Harmonia 38',
    image: cruiseSide,
    mobileImage: heroMobileAngle,
    description: 'Thiết kế cân bằng hoàn hảo giữa boong tắm nắng và phòng khách toàn cảnh.',
    detail: 'Harmonia 38 là lựa chọn cân bằng giữa sự thân mật và khả năng tiếp đón. Mỗi đường cong được hoàn thiện để ánh sáng tự nhiên đi sâu vào phòng khách, mở ra một nhịp sống khoáng đạt giữa vịnh.',
    specifications: [
      ['Chiều dài', '38 m'],
      ['Sức chứa', '12 khách · 5 cabin'],
      ['Tầm hoạt động', '650 hải lý'],
      ['Tình trạng', 'Đặt đóng theo yêu cầu']
    ],
    interior: [
      { title: 'Phòng khách hai tầng', image: yachtInteriorLounge },
      { title: 'Suite chủ nhân hướng biển', image: yachtInteriorSuite },
      { title: 'Boong sau cho bữa tối riêng', image: yachtInteriorDining }
    ],
    services: onboardServices,
    gallery: [cruiseSide, cruiseDeck, cruiseAngle, cruiseProfile]
  },
  {
    slug: 'harmonia-45',
    name: 'Harmonia 45',
    image: cruiseAngle,
    mobileImage: heroMobileDeck,
    description: 'Kỳ hạm tầm xa dành cho những hải trình dài ngày và tiếp đón thượng khách.',
    detail: 'Là kỳ hạm của bộ sưu tập, Harmonia 45 được sinh ra cho những hải trình dài ngày. Tỷ lệ bề thế, không gian tiếp khách tinh tế và từng cabin được thiết kế như một suite riêng trên vịnh.',
    specifications: [
      ['Chiều dài', '45 m'],
      ['Sức chứa', '14 khách · 6 cabin'],
      ['Tầm hoạt động', '900 hải lý'],
      ['Tình trạng', 'Đặt đóng theo yêu cầu']
    ],
    interior: [
      { title: 'Sundeck đa tầng', image: yachtInteriorSundeck },
      { title: 'Phòng ăn dành cho 14 khách', image: yachtInteriorDining },
      { title: 'Phòng suite chủ nhân toàn cảnh', image: yachtInteriorSuite }
    ],
    services: onboardServices,
    gallery: [cruiseAngle, cruiseProfile, cruiseSide, cruiseDeck]
  }
];

export function getYachtBySlug(slug) {
  return yachts.find((yacht) => yacht.slug === slug);
}

export const charterSteps = [
  {
    number: '01',
    icon: 'route',
    title: 'Chọn lịch trình',
    description: 'Tùy chọn tuyến tham quan vịnh Hạ Long, Lan Hạ hoặc Bái Tử Long theo nhịp thời gian riêng.'
  },
  {
    number: '02',
    icon: 'bed',
    title: 'Chọn cabin',
    description: 'Sắp xếp phòng suite chủ nhân và các cabin khách với tầm nhìn biển không giới hạn.'
  },
  {
    number: '03',
    icon: 'tune',
    title: 'Cá nhân hóa',
    description: 'Thực đơn đầu bếp riêng, rượu vang tuyển chọn và các hoạt động tĩnh dưỡng trên boong.'
  },
  {
    number: '04',
    icon: 'sailing',
    title: 'Lên tàu',
    description: 'Đón tiếp kín đáo tại bến cảng riêng Bãi Cháy và bắt đầu kỳ nghỉ trọn vẹn.'
  }
];
