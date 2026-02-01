import { get, set, del, update, createStore } from 'idb-keyval'
import type { IWidgetData, IWidgetId } from '~/feature/widget/types'

export function useWidgetsStore() {
  const store = createStore('widgets-store', 'widgets')

  const getWidget = async (id: IWidgetId) => {
    const rawData = await get(id, store)
    // Some validation
    const data: IWidgetData = JSON.parse(rawData)
    return data
  }
  const createWidget = async (data: IWidgetData) => {
    const id: IWidgetId = crypto.randomUUID()
    await set(id, JSON.stringify(data), store)
    return id
  }
  const updateWidget = async (id: IWidgetId, data: IWidgetData) => {
    return await update(id, () => JSON.stringify(data), store)
  }
  const deleteWidget = async (id: IWidgetId) => {
    return await del(id, store)
  }

  return {
    getWidget,
    createWidget,
    updateWidget,
    deleteWidget,
  }
}
