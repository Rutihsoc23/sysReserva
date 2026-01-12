<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cita extends Model
{
    use HasFactory;
    protected $fillable = [
        'nombre_paciente',
        'especialidad',
        'fecha_cita',
    ];
    protected $casts = [
        'fecha_cita' => 'date',
    ];
}
