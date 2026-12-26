export interface Project {
	slug: string;
	name: string;
	subtitle: string;
	dates: string;
	summary: string;
	technologies: string[];
	highlights: string[];
	featured: boolean;
	repositoryUrl?: string;
	reportPath?: string;
}

export const projects: Project[] = [
	{
		slug: 'polaris',
		name: 'Polaris',
		subtitle: 'Senior Design · Project Manager & Backend Developer',
		dates: 'August 2026 – Present',
		summary: 'A high-precision indoor-mapping platform built by a 10-person team.',
		technologies: ['Python', 'AWS S3'],
		highlights: [
			'Lead project planning, sponsor communication, and technical milestone coordination.',
			'Contribute to the design and implementation of a dual-speed data update and validation pipeline.',
		],
		featured: true,
	},
	{
		slug: 'deeppacket',
		name: 'DeepPacket',
		subtitle: 'Modular Network Packet Inspection Tool',
		dates: 'January–May 2026',
		summary: 'A packet-inspection tool for live capture, protocol validation, and PCAP analysis.',
		technologies: ['C++', 'ImGui', 'CMake', 'Linux sockets'],
		highlights: [
			'Built live Ethernet packet capture with raw Linux sockets and protocol parsing for IPv4, ARP, ICMP, TCP, and UDP.',
			'Designed a lock-free SPSC ring buffer for a real-time, multithreaded capture pipeline.',
			'Implemented PCAP import/export and tests for parsing, validation, and malformed packets; used TSan, ASan, and UBSan during development.',
		],
		featured: true,
		repositoryUrl: 'https://github.com/JohnVarghese007/DeepPacket',
	},
	{
		slug: 'brats-brain-tumor-segmentation',
		name: 'BraTS Brain Tumor Segmentation',
		subtitle: 'CAP 5415 Course Project',
		dates: 'November–December 2026',
		summary:
			'Trained a 2D U-Net in PyTorch to segment tumor regions in axial MRI slices from BraTS 2020.',
		technologies: ['Python', 'PyTorch', 'NumPy', 'SciPy'],
		highlights: [
			'Implemented the 2D U-Net, training pipeline, and shared Dice-metric helpers; trained with cross-entropy and Dice losses and selected the checkpoint with the best validation Dice.',
			'Evaluated the selected checkpoint on the test set, reporting Dice scores for whole tumor, tumor core, and enhancing tumor.',
			'Trained for 20 epochs on a Colab T4, documented the workflow in a reproducible notebook, and wrote the report\'s Methods and Future Work sections.',
		],
		featured: false,
		repositoryUrl:
			'https://github.com/JohnVarghese007/BraTS-Brain-Tumor-Segmentation',
		reportPath: 'content/projects/brain-segmentation-report.pdf',
	},
	{
		slug: 'inkboard',
		name: 'InkBoard',
		subtitle: 'Real-Time Collaborative Whiteboard',
		dates: 'March–April 2026',
		summary: 'A collaborative whiteboard with synchronized, conflict-free editing.',
		technologies: ['MERN', 'TypeScript', 'Yjs', 'WebSockets', 'Jest'],
		highlights: [
			'Built backend authentication with JWT sessions and Google OAuth, and integrated backend APIs into the React frontend.',
			'Implemented CRDT-based collaborative text editing with Yjs and conflict-free synchronization.',
			'Created a backend endpoint test suite using Jest and a dedicated test database.',
		],
		featured: true,
		repositoryUrl: 'https://github.com/JohnVarghese007/Inkboard',
	},
];
