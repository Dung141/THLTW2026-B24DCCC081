export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},


	// TH02 exercises
	{
		path: '/th02',
		name: 'TH02',
		routes: [
			{
				path: '/th02/bai1',
				component: './TH02/Bai1',
			},
				{
					path: '/th02/bai2',
					name: 'Bai2',
					routes: [
						{
							path: '/th02/bai2/khoi',
							component: './TH02/Bai2/Khoi',
						},
						{
							path: '/th02/bai2/mon',
							component: './TH02/Bai2/Monhoc',
						},
						{
							path: '/th02/bai2/cauhoi',
							component: './TH02/Bai2/Cauhoi',
						},
						{
							path: '/th02/bai2/dethi',
							component: './TH02/Bai2/Dethi',
						},
						{
							path: '/th02/bai2',
							exact: true,
							component: './TH02/Bai2',
						},
					],
				},
			{
				path: '/th02',
				redirect: '/th02/bai1',
			},
		],
	},

	// TH03 exercises
	{
		path: '/th03',
		name: 'TH03',
		component: './TH03',
		icon: 'CalendarOutlined',
	},

	// TH04 exercises
	{
		path: '/th04',
		name: 'TH04',
		component: './TH04',
		icon: 'FileTextOutlined',
	},
	// TH05 exercises
	{
		path: '/th05',
		name: 'TH05',
		component: './TH05',
		icon: 'AppstoreOutlined',
	},
	{
		path: '/th06',
		name: 'TH06',
		component: './TH06',
		icon: 'AppstoreOutlined',
	},
	// TH07 exercises
	{
		path: '/th07',
		name: 'TH07',
		component: './TH07',
		icon: 'AppstoreOutlined',
	},
	{
		path: '/th08',
		name: 'TH08',
		component: './TH08',
		icon: 'HeartOutlined',
	},
	{
		path: '/th09',
		name: 'TH09',
		component: './TH09',
		icon: 'ProfileOutlined',
	},
	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		layout: false,
		hideInMenu: true,
		routes: [
			{
				path: '/notification/subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: '/notification/check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: '/notification',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
	},
	// KTGK exercises
	{
		path: '/ktgk',
		name: 'KTGK',
		exact: true,
		component: './KTGK/index',
		icon: 'ShoppingCartOutlined',
	},

	{
		path: '/',
		redirect: '/dashboard',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];

