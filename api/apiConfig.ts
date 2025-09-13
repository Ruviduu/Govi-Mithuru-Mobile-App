const BASE_URL = "http://192.168.43.145:8082/api/com-test";

export const API_ENDPOINTS = {
  LOGIN: `${BASE_URL}/login-user`,
  REGISTER: `${BASE_URL}/create-user`,
  USERS: `${BASE_URL}/users`,

  CREATE_NEW_PRODUCT: `${BASE_URL}/add-product`,
  GET_ALL_Product: `${BASE_URL}/view-product`,
  UPDATE_SINGLE_PRODUCT: `${BASE_URL}/update-product`,
  DELETE_SINGLE_PRODUCT: `${BASE_URL}/delete-product`,


  CREATE_MESSAGE: `${BASE_URL}/add-message`,
  GET_ALL_MESSAGE: `${BASE_URL}/view-message`,
  DELETE_MESSAGE: `${BASE_URL}/delete-message`,
};