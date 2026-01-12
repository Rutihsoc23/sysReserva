<!DOCTYPE html>
<html>
<head>
    <title>Editar Cita</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="p-10 bg-gray-100">
    <h1 class="text-2xl font-bold mb-5">Editar Cita</h1>

    <form action="{{ route('citas.update', $cita->id) }}" method="POST" class="bg-white p-5 rounded shadow max-w-md">
        @csrf
        @method('PUT') <div class="mb-4">
            <label class="block">Paciente:</label>
            <input type="text" name="nombre_paciente" value="{{ $cita->nombre_paciente }}" class="border w-full p-2 rounded">
        </div>

        <div class="mb-4">
            <label class="block">Especialidad:</label>
            <select name="especialidad" class="border w-full p-2 rounded">
                <option value="Cardiología" {{ $cita->especialidad == 'Cardiología' ? 'selected' : '' }}>Cardiología</option>
                <option value="Pediatría" {{ $cita->especialidad == 'Pediatría' ? 'selected' : '' }}>Pediatría</option>
                <option value="General" {{ $cita->especialidad == 'General' ? 'selected' : '' }}>Medicina General</option>
            </select>
        </div>

        <div class="mb-4">
            <label class="block">Fecha:</label>
            <input type="date" name="fecha_cita" value="{{ $cita->fecha_cita->format('Y-m-d') }}" class="border w-full p-2 rounded">
        </div>

        <button type="submit" class="bg-yellow-500 text-white px-4 py-2 rounded">Actualizar Cita</button>
        <a href="{{ route('citas.index') }}" class="ml-2 text-gray-600">Cancelar</a>
    </form>
</body>
</html>
