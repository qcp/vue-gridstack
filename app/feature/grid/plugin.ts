import { GridStack } from 'gridstack'
import { pluginUtils } from './utils'

const gridPlugin = () => {
  GridStack.renderCB = pluginUtils.gridRenderer
  console.debug('GRID: Set plugin')
}

export default gridPlugin
