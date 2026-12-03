import axios from 'axios'

function getServerMessage(error) {
  const responseData = error.response?.data

  if (typeof responseData === 'string') {
    return responseData
  }

  return responseData?.message || responseData?.error || ''
}

function getUserMessage(error) {
  if (!error.response) {
    return '서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.'
  }

  const status = error.response.status
  const serverMessage = getServerMessage(error)
  const normalizedMessage = serverMessage.toUpperCase()

  // Oracle 및 DB 내부 오류가 화면에 그대로 노출되지 않도록 변환한다.
  if (
    normalizedMessage.includes('ORA-00001') ||
    normalizedMessage.includes('UNIQUE CONSTRAINT') ||
    normalizedMessage.includes('UK_')
  ) {
    return '이미 등록된 데이터입니다. 중복된 값을 확인해 주세요.'
  }

  if (normalizedMessage.includes('ORA-02291')) {
    return '연결할 대상 데이터가 존재하지 않습니다. 입력한 ID를 확인해 주세요.'
  }

  if (normalizedMessage.includes('ORA-02292')) {
    return '다른 데이터에서 사용 중이므로 삭제할 수 없습니다.'
  }

  if (
    normalizedMessage.includes('ORA-') ||
    normalizedMessage.includes('COULD NOT EXECUTE STATEMENT') ||
    normalizedMessage.includes('INSERT INTO') ||
    normalizedMessage.includes('UPDATE ') ||
    normalizedMessage.includes('DELETE FROM') ||
    normalizedMessage.includes('SQL')
  ) {
    return '데이터를 처리하지 못했습니다. 입력 내용을 확인해 주세요.'
  }

  // 백엔드가 사용자용 메시지를 반환한 경우에는 해당 메시지를 사용한다.
  if (serverMessage) {
    return serverMessage
  }

  if (status === 400) {
    return '입력값의 형식이 올바르지 않습니다.'
  }

  if (status === 404) {
    return '요청한 정보를 찾을 수 없습니다.'
  }

  if (status === 409) {
    return '이미 등록되었거나 다른 데이터에서 사용 중인 항목입니다.'
  }

  if (status >= 500) {
    return '서버에서 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
  }

  return '요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.'
}

export function setupAxiosErrorHandling() {
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      const message = getUserMessage(error)

      if (error.response) {
        const responseData = error.response.data

        error.response.data =
          responseData && typeof responseData === 'object'
            ? { ...responseData, message }
            : { message }
      }

      return Promise.reject(error)
    },
  )
}
