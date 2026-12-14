export const homePath = '/'
export const examPath = '/exam'
export const lectureRoute = '/lectures/:lectureId'

export function lecturePath(lectureId: string) {
  return '/lectures/' + encodeURIComponent(lectureId)
}
