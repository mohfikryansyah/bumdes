<?php

namespace App\Console\Commands;

use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

#[Signature('make:enum ${name}')]
#[Description('Create Enum')]
class MakeEnumCommand extends Command
{
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $name = $this->argument('name');

        $path = app_path("Enums/{$name}");

        if (! File::exists($path)) {
            File::makeDirectory($path, 0755, true);
        }

        $fileName = "{$name}";

        $file = "{$path}/{$fileName}.php";

        if (File::exists($file)) {
            $this->warn("{$fileName} already exists.");
        }

        File::put($file, $this->getStub($name));

        $this->info("Created: {$fileName}");
    }

    protected function getStub(string $name): string
    {
        return <<<PHP
    <?php

    namespace App\\Enums\\{$name};

    enum {$name}: string
    {
        // case ACTIVE = 'active';
    }

    PHP;
        }
}
