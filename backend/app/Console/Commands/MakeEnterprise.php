<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class MakeEnterprise extends Command
{
    protected $signature = 'make:enterprise
                            {name : The name of the module}
                            {--force : Overwrite existing files}';

    protected $description = 'Create an enterprise module with Model, Migration, Controller, Requests, Resource, Service, Repository and Policy';

    public function handle(): int
    {
        $name = Str::studly($this->argument('name'));

        $plural = Str::pluralStudly($name);

        $lower = Str::lower($name);

        $this->info("Creating {$name} enterprise module...");

        /*
        |--------------------------------------------------------------------------
        | Laravel Artisan generated files
        |--------------------------------------------------------------------------
        */

        $this->call('make:model', [
            'name' => $name,
            '-m' => true,
            '-f' => true,
            '-s' => true,
            '--force' => $this->option('force'),
        ]);

        $this->call('make:controller', [
            'name' => "Api/{$plural}/{$name}Controller",
            '--api' => true,
        ]);

        $this->call('make:resource', [
            'name' => "{$name}Resource",
        ]);

        $this->call('make:request', [
            'name' => "{$name}/Store{$name}Request",
        ]);

        $this->call('make:request', [
            'name' => "{$name}/Update{$name}Request",
        ]);

        $this->call('make:policy', [
            'name' => "{$name}Policy",
            '--model' => $name,
        ]);

        /*
        |--------------------------------------------------------------------------
        | Repository
        |--------------------------------------------------------------------------
        */

        $repositoryDirectory = app_path('Repositories');

        if (!File::exists($repositoryDirectory)) {
            File::makeDirectory(
                $repositoryDirectory,
                0755,
                true
            );
        }

        $repositoryPath =
            $repositoryDirectory . "/{$name}Repository.php";

        if (!File::exists($repositoryPath) || $this->option('force')) {

            File::put(
                $repositoryPath,
                $this->repositoryTemplate($name)
            );

            $this->info(
                "Repository [{$repositoryPath}] created successfully."
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Service
        |--------------------------------------------------------------------------
        */

        $serviceDirectory = app_path('Services');

        if (!File::exists($serviceDirectory)) {
            File::makeDirectory(
                $serviceDirectory,
                0755,
                true
            );
        }

        $servicePath =
            $serviceDirectory . "/{$name}Service.php";

        if (!File::exists($servicePath) || $this->option('force')) {

            File::put(
                $servicePath,
                $this->serviceTemplate($name)
            );

            $this->info(
                "Service [{$servicePath}] created successfully."
            );
        }

        $this->newLine();

        $this->info(
            "Enterprise module [{$name}] created successfully!"
        );

        return self::SUCCESS;
    }

    /*
    |--------------------------------------------------------------------------
    | Repository Template
    |--------------------------------------------------------------------------
    */

    private function repositoryTemplate(string $name): string
    {
        return <<<PHP
<?php

namespace App\\Repositories;

use App\\Models\\{$name};

class {$name}Repository
{
    protected {$name} \$model;

    public function __construct({$name} \$model)
    {
        \$this->model = \$model;
    }

    /**
     * Get all records.
     */
    public function all()
    {
        return \$this->model->query()->latest()->get();
    }

    /**
     * Find record by ID.
     */
    public function findById(int \$id)
    {
        return \$this->model->findOrFail(\$id);
    }

    /**
     * Create record.
     */
    public function create(array \$data)
    {
        return \$this->model->create(\$data);
    }

    /**
     * Update record.
     */
    public function update(int \$id, array \$data)
    {
        \$model = \$this->findById(\$id);

        \$model->update(\$data);

        return \$model->fresh();
    }

    /**
     * Delete record.
     */
    public function delete(int \$id): bool
    {
        \$model = \$this->findById(\$id);

        return \$model->delete();
    }
}

PHP;
    }

    /*
    |--------------------------------------------------------------------------
    | Service Template
    |--------------------------------------------------------------------------
    */

    private function serviceTemplate(string $name): string
    {
        return <<<PHP
<?php

namespace App\\Services;

use App\\Repositories\\{$name}Repository;

class {$name}Service
{
    protected {$name}Repository \$repository;

    public function __construct({$name}Repository \$repository)
    {
        \$this->repository = \$repository;
    }

    /**
     * Get all records.
     */
    public function getAll()
    {
        return \$this->repository->all();
    }

    /**
     * Get record.
     */
    public function getById(int \$id)
    {
        return \$this->repository->findById(\$id);
    }

    /**
     * Create record.
     */
    public function create(array \$data)
    {
        return \$this->repository->create(\$data);
    }

    /**
     * Update record.
     */
    public function update(int \$id, array \$data)
    {
        return \$this->repository->update(\$id, \$data);
    }

    /**
     * Delete record.
     */
    public function delete(int \$id)
    {
        return \$this->repository->delete(\$id);
    }
}

PHP;
    }
}