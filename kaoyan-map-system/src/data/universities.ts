export interface University {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  location: string;
  level: string; // 985/211/双一流等
  subjects: string[]; // 考研科目
}

export const universities: University[] = [
  {
    id: 1,
    name: "清华大学",
    latitude: 39.9993,
    longitude: 116.3267,
    location: "北京市海淀区",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "计算机", "物理"]
  },
  {
    id: 2,
    name: "北京大学",
    latitude: 39.9924,
    longitude: 116.3058,
    location: "北京市海淀区",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "中文", "历史", "哲学"]
  },
  {
    id: 3,
    name: "中国人民大学",
    latitude: 39.9736,
    longitude: 116.3166,
    location: "北京市海淀区",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "经济", "管理", "法学"]
  },
  {
    id: 4,
    name: "北京航空航天大学",
    latitude: 39.9826,
    longitude: 116.3508,
    location: "北京市海淀区",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "计算机", "机械", "自动化"]
  },
  {
    id: 5,
    name: "复旦大学",
    latitude: 31.2989,
    longitude: 121.5012,
    location: "上海市杨浦区",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "经济", "新闻", "医学"]
  },
  {
    id: 6,
    name: "上海交通大学",
    latitude: 31.0234,
    longitude: 121.4347,
    location: "上海市闵行区",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "计算机", "机械", "电子"]
  },
  {
    id: 7,
    name: "浙江大学",
    latitude: 30.3089,
    longitude: 120.0823,
    location: "浙江省杭州市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "计算机", "控制", "土木"]
  },
  {
    id: 8,
    name: "南京大学",
    latitude: 32.0567,
    longitude: 118.7781,
    location: "江苏省南京市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "物理", "化学", "计算机"]
  },
  {
    id: 9,
    name: "武汉大学",
    latitude: 30.5414,
    longitude: 114.3622,
    location: "湖北省武汉市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "法学", "新闻", "测绘"]
  },
  {
    id: 10,
    name: "华中科技大学",
    latitude: 30.5138,
    longitude: 114.4208,
    location: "湖北省武汉市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "机械", "电气", "计算机"]
  },
  {
    id: 11,
    name: "中山大学",
    latitude: 23.0978,
    longitude: 113.3822,
    location: "广东省广州市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "管理", "医学", "哲学"]
  },
  {
    id: 12,
    name: "西安交通大学",
    latitude: 34.2392,
    longitude: 108.9886,
    location: "陕西省西安市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "机械", "电气", "管理"]
  },
  {
    id: 13,
    name: "哈尔滨工业大学",
    latitude: 45.7422,
    longitude: 126.6278,
    location: "黑龙江省哈尔滨市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "机械", "计算机", "材料"]
  },
  {
    id: 14,
    name: "四川大学",
    latitude: 30.6356,
    longitude: 104.0808,
    location: "四川省成都市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "医学", "文学", "工学"]
  },
  {
    id: 15,
    name: "厦门大学",
    latitude: 24.4381,
    longitude: 118.0931,
    location: "福建省厦门市",
    level: "985/211/双一流",
    subjects: ["数学", "英语", "政治", "经济", "会计", "化学"]
  }
];
