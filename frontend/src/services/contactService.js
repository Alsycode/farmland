import api from './apiClient';

/**
 * Contact / Enquiry messages
 */
const messageService = {
  send(data) {
    return api.post("/contact", data);
  },
};
s
export default messageService;
