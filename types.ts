
export interface MenuItem {
  id: string;
  day: string;
  meal: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner';
  dish: string;
  calories: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  status: 'In Stock' | 'Low' | 'Out of Stock';
  lastUpdated: string;
}

export interface Feedback {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
  category: 'Quality' | 'Service' | 'Hygiene' | 'Variety';
}

export interface AttendanceRecord {
  date: string;
  meal: string;
  totalPresent: number;
  totalAbsent: number;
}

export interface Payment {
  id: string;
  studentName: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Failed';
  type: 'Monthly Fee' | 'Extra Meal' | 'Recharge';
}
