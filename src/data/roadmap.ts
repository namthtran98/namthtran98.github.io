import type { Text } from '../i18n';

export interface RoadmapModule {
  /** Khoảng buổi học trong khóa 80 buổi. */
  sessions: string;
  status: 'upcoming' | 'learning' | 'done';
  title: Text;
  summary: Text;
}

export const roadmap: RoadmapModule[] = [
  {
    sessions: '01–17',
    status: 'learning',
    title: { vi: 'Máy tính và mạng căn bản', en: 'PC hardware and basic networking' },
    summary: {
      vi: 'Lắp ráp, xử lý sự cố, máy in, hosting và domain',
      en: 'Assembly, troubleshooting, printers, hosting and domains',
    },
  },
  {
    sessions: '18–32',
    status: 'upcoming',
    title: { vi: 'Hạ tầng mạng', en: 'Network infrastructure' },
    summary: { vi: 'TCP/IP, Access Point, FortiGate', en: 'TCP/IP, Access Point, FortiGate' },
  },
  {
    sessions: '33–51',
    status: 'upcoming',
    title: { vi: 'Hệ thống máy chủ', en: 'Server systems' },
    summary: {
      vi: 'Windows Server, Active Directory, DNS, DHCP, Linux',
      en: 'Windows Server, Active Directory, DNS, DHCP, Linux',
    },
  },
  {
    sessions: '52–68',
    status: 'upcoming',
    title: { vi: 'Cloud và ảo hóa', en: 'Cloud and virtualization' },
    summary: { vi: 'Microsoft 365, Intune, VMware, Hyper-V', en: 'Microsoft 365, Intune, VMware, Hyper-V' },
  },
  {
    sessions: '69–80',
    status: 'upcoming',
    title: { vi: 'Giám sát, vận hành và đồ án', en: 'Monitoring, operations and final project' },
    summary: {
      vi: 'Giám sát máy chủ, Asterisk, tiêu chuẩn vận hành IT',
      en: 'Server monitoring, Asterisk, IT operating standards',
    },
  },
];
