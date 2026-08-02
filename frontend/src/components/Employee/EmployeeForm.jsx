import InputField from "./InputField";
import DateField from "./DateField";
import ImageUpload from "./ImageUpload";
import useEmployeeForm from "../../hooks/useEmployeeForm";

export default function EmployeeForm() {

    const {

        register,

        handleSubmit,

        setValue,

        formState: { errors }

    } = useEmployeeForm();

    const onSubmit = (data) => {

        console.log(data);

    };

    return (

        <form

            onSubmit={handleSubmit(onSubmit)}

            className="space-y-6"

        >

            <ImageUpload

                register={register}

                setValue={setValue}

            />

            <div className="grid grid-cols-2 gap-4">

                <InputField

                    label="Employee Code"

                    name="employee_code"

                    register={register}

                    error={errors.employee_code}

                />

                <InputField

                    label="First Name"

                    name="first_name"

                    register={register}

                    error={errors.first_name}

                />

                <InputField

                    label="Last Name"

                    name="last_name"

                    register={register}

                    error={errors.last_name}

                />

                <InputField

                    label="Email"

                    name="email"

                    type="email"

                    register={register}

                    error={errors.email}

                />

                <InputField

                    label="Phone"

                    name="phone"

                    register={register}

                    error={errors.phone}

                />

                <DateField

                    label="Joining Date"

                    name="joining_date"

                    register={register}

                    error={errors.joining_date}

                />

            </div>

            <div className="flex justify-end gap-3">

                <button

                    type="button"

                    className="px-5 py-2 border rounded-lg"

                >

                    Cancel

                </button>

                <button

                    type="submit"

                    className="px-5 py-2 bg-blue-600 text-white rounded-lg"

                >

                    Save Employee

                </button>

            </div>

        </form>

    );

}