import axios from "axios"

export const axiosInstance = axios.create({});

export const apiConnector = (method, url, bodyData, headers, params) => {
  const storedToken = localStorage.getItem("token");
  let parsedToken = null;
  if (storedToken) {
    try {
      parsedToken = JSON.parse(storedToken);
    } catch (error) {
      parsedToken = storedToken;
    }
  }

  const authHeader = parsedToken
    ? { Authorization: `Bearer ${parsedToken}` }
    : {};
  const finalHeaders = { ...authHeader, ...(headers || {}) };
  const hasHeaders = Object.keys(finalHeaders).length > 0;

  return axiosInstance({
    method:`${method}`,
    url:`${url}`,
    data: bodyData ? bodyData : null,
    headers: hasHeaders ? finalHeaders : null,
    params: params ? params : null
  });
};