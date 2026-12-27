const BASE_WAGE = 205;          // 基本薪資（元／小時）
const VEHICLE_WEAR_RATE = 1.25; // 機車損耗率
const RATE_PER_HOUR = BASE_WAGE * VEHICLE_WEAR_RATE; // 時薪 = 基本薪資 × 機車損耗率 = 256.25

const MIN_AMOUNT = 47.01; // 最低金額（新公式，依官網公布）

// 舊公式（時薪 245、最低 45 元）訂單開始時間早於各平台新公式生效時間者沿用
const LEGACY_RATE_PER_HOUR = 245;
const LEGACY_MIN_AMOUNT = 45;
const FOODPANDA_NEW_FORMULA_START = new Date(2026, 11, 28, 11, 0, 0).getTime(); // foodpanda：2026/12/28 11:00 起（裝置當地時間）
const UBER_NEW_FORMULA_START = new Date(2027, 0, 1).getTime();                  // Uber Eats：2027/1/1 00:00 起

const DAYS_MAP = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

const STORE_LIST = [];
