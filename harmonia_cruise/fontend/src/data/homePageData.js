import cruiseAngle from '../../images/cruise-angle.jpg';
import cruiseProfile from '../../images/cruise-profile.jpg';
import cruiseSide from '../../images/cruise-side.jpg';

export const specifications = [
  ['Chiều dài', '38.5 m'],
  ['Sức chứa', '12 khách · 5 cabin'],
  ['Năm đóng', '2025'],
  ['Tình trạng', 'Liên hệ']
];

export const yachts = [
  {
    name: 'Harmonia 32',
    image: cruiseProfile,
    description: 'Phiên bản tinh gọn dành cho những chuyến du ngoạn gia đình riêng tư.'
  },
  {
    name: 'Harmonia 38',
    image: cruiseSide,
    description: 'Thiết kế cân bằng hoàn hảo giữa boong tắm nắng và phòng khách toàn cảnh.'
  },
  {
    name: 'Harmonia 45',
    image: cruiseAngle,
    description: 'Kỳ hạm tầm xa dành cho những hải trình dài ngày và tiếp đón thượng khách.'
  }
];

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
