import {formatDistanceToNow} from 'date-fns'

const getTimeAgo = dateString =>
  formatDistanceToNow(new Date(dateString), {addSuffix: true}).replace(
    /^(over|about|almost)\s+/i,
    '',
  )

export default getTimeAgo
