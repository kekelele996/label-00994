import { ref, reactive } from 'vue'
import { useLoading } from './useLoading'
import { usePagination } from './usePagination'

interface UseTableOptions<T> {
  fetchApi: (params: any) => Promise<{ list: T[]; total: number }>
  immediate?: boolean
  defaultParams?: Record<string, any>
}

/**
 * 表格数据 Hook
 */
export function useTable<T = any>(options: UseTableOptions<T>) {
  const { fetchApi, immediate = true, defaultParams = {} } = options

  const tableData = ref<T[]>([])
  const { loading, withLoading } = useLoading()
  const { pagination, setTotal, setPage, setPageSize, reset } = usePagination()

  const searchParams = reactive({ ...defaultParams })

  const fetchData = async () => {
    await withLoading(async () => {
      const params = {
        ...searchParams,
        page: pagination.page,
        pageSize: pagination.pageSize,
      }
      const { list, total } = await fetchApi(params)
      tableData.value = list
      setTotal(total)
    })
  }

  const handleSearch = () => {
    reset()
    fetchData()
  }

  const handleReset = () => {
    Object.keys(searchParams).forEach((key) => {
      searchParams[key] = defaultParams[key] ?? ''
    })
    handleSearch()
  }

  const handlePageChange = (page: number) => {
    setPage(page)
    fetchData()
  }

  const handleSizeChange = (size: number) => {
    setPageSize(size)
    fetchData()
  }

  // 立即加载
  if (immediate) {
    fetchData()
  }

  return {
    tableData,
    loading,
    pagination,
    searchParams,
    fetchData,
    handleSearch,
    handleReset,
    handlePageChange,
    handleSizeChange,
  }
}
