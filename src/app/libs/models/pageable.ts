export interface Pageable {
  hasNext: boolean;
  hasPrev: boolean;
  currentPage: number;
  totalPages: number
  pageSize: number
}
