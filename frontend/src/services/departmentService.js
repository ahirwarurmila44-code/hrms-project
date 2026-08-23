import api from "../api/api";

const departmentService = {

    dropdown() {

        return api.get("/departments/dropdown");

    }

};

export default departmentService;