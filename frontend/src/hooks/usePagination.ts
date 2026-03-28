import { reactive, computed } from 'vue'

interface PaginationOptions {
  page?: number
  pageSize?: number
  pageSizes?: number[]
}

/**
 * 分页 Hook
 */
export function usePagination(options: PaginationOptions = {}) {
  const pagination = reactive({
    page: options.page || 1,
    pageSize: options.pageSize || 10,
    total: 0,
    pageSizes: options.pageSizes || [10, 20, 50, 100],
  })

  const offset = computed(() => (pagination.page - 1) * pagination.pageSize)

  const setTotal = (total: number) => {
    pagination.total = total
  }

  const setPage = (page: number) => {
    pagination.page = page
  }

  const setPageSize = (pageSize: number) => {
    pagination.pageSize = pageSize
    pagination.page = 1
  }

  const reset = () => {
    pagination.page = 1
    pagination.total = 0
  }

  return {
    pagination,
    offset,
    setTotal,
    setPage,
    setPageSize,
    reset,
  }
}
