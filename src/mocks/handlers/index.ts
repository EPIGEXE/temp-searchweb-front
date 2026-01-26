import { authHandlers } from './auth'
import { folderHandlers } from './folders'
import { linkHandlers } from './links'
import { websHandlers } from './webs'

export const handlers = [...authHandlers, ...folderHandlers, ...linkHandlers, ...websHandlers]
