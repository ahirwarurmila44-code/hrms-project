<?php

namespace App\Services;

use App\Repositories\Contracts\EmployeeRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EmployeeService
{
    /**
     * Employee Repository.
     */
    protected EmployeeRepositoryInterface $employeeRepository;

    /**
     * Constructor.
     */
    public function __construct(EmployeeRepositoryInterface $employeeRepository)
    {
        $this->employeeRepository = $employeeRepository;
    }

    /**
     * Get employee listing.
     */
    public function getEmployees(array $filters): LengthAwarePaginator
    {
        return $this->employeeRepository->getEmployees($filters);
    }

    /**
     * Get employee details.
     */
    public function getEmployee(int $id)
    {
        return $this->employeeRepository->findById($id);
    }
}




// ========================================================================================
// <?php

// namespace App\Services;

// use App\Models\Employee;
// use App\Repositories\Contracts\EmployeeRepositoryInterface;
// use Illuminate\Http\UploadedFile;
// use Illuminate\Support\Facades\DB;
// use Illuminate\Support\Facades\Log;
// use Illuminate\Support\Facades\Storage;
// use Illuminate\Support\Str;
// use App\Exceptions\EmployeeException;

// class EmployeeService
// {
//     public function __construct(
//         protected EmployeeRepositoryInterface $employeeRepository
//     ) {}

//     public function getEmployees(array $filters)
//     {
//         return $this->employeeRepository->all($filters);
//     }

//     public function getEmployee(int $id): Employee
//     {
//         return $this->employeeRepository->find($id);
//     }

//     public function create(array $data): Employee
//     {
//         DB::beginTransaction();

//         try {

//             $data['employee_code'] = $this->generateEmployeeCode();

//             if (isset($data['photo'])) {
//                 $data['photo'] = $this->uploadPhoto($data['photo']);
//             }

//             $employee = $this->employeeRepository->create($data);

//             DB::commit();

//             return $employee;

//         } catch (\Throwable $e) {

//             DB::rollBack();
//              Log::error('Employee creation failed', [
//                 'message' => $e->getMessage(),
//                 'trace' => $e->getTraceAsString(),
//             ]);
//             throw new EmployeeException($e->getMessage());
//         }
//     }

//     public function update(Employee $employee, array $data): Employee
//     {
//         DB::beginTransaction();

//         try {

//             if (isset($data['photo'])) {

//                 if ($employee->photo) {
//                     Storage::disk('public')->delete($employee->photo);
//                 }

//                 $data['photo'] = $this->uploadPhoto($data['photo']);
//             }

//             $employee = $this->employeeRepository->update($employee, $data);

//             DB::commit();

//             return $employee;

//         } catch (\Throwable $e) {

//             DB::rollBack();

//             throw new EmployeeException($e->getMessage());
//         }
//     }

//     public function delete(Employee $employee): void
//     {
//         $this->employeeRepository->delete($employee);
//     }

//     private function uploadPhoto(UploadedFile $photo): string
//     {
//         $filename = Str::uuid().'.'.$photo->extension();

//         return $photo->storeAs(
//             'employees',
//             $filename,
//             'public'
//         );
//     }

//     private function generateEmployeeCode(): string
//     {
//         $last = Employee::latest('id')->first();

//         $number = $last
//             ? $last->id + 1
//             : 1;

//         return 'EMP'.str_pad($number,5,'0',STR_PAD_LEFT);
//     }
// }