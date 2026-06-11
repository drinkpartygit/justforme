export interface RoutineItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface UploadedPhoto {
  id: string;
  name: string;
  dataUrl: string;
  createdAt: string;
}

export interface DayEntry {
  date: string;
  score?: number;
  morningRoutine: RoutineItem[];
  eveningRoutine: RoutineItem[];
  notes: string;
  photos: UploadedPhoto[];
}
