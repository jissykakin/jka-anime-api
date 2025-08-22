import { Pagination } from "@libs/models/anime-api.model";
import { Pageable } from "@libs/models/pageable";

export class pageableMapper {

  static fromApi( api : Pagination): Pageable {
    return {
        hasNext: api.has_next_page,
        hasPrev: api.current_page > 1,
        currentPage: api.current_page,
        totalPages: api.last_visible_page,
        pageSize: api.items.per_page
    }
  }
}
