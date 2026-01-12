<!DOCTYPE html>
<html>
<head>
    <title>Nueva Cita</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="p-10 bg-gray-100">
    <h1 class="text-2xl font-bold mb-5">Agendar Cita</h1>

    <form action="{{ route('citas.store') }}" method="POST" class="bg-white p-5 rounded shadow max-w-md">
        @csrf

        <div class="mb-4">
            <label class="block">Paciente:</label>
            <input type="text" name="nombre_paciente" class="border w-full p-2 rounded" id="paciente">
        </div>

        <div class="mb-4">
            <label class="block">Especialidad:</label>
            <select name="especialidad" class="border w-full p-2 rounded" id="especialidad">
                <option value="Cardiología">Cardiología</option>
                <option value="Pediatría">Pediatría</option>
                <option value="General">Medicina General</option>
            </select>
        </div>

        <div class="mb-4">
            <label class="block">Fecha:</label>
            <input type="date" name="fecha_cita" class="border w-full p-2 rounded" id="fecha">

            @error('fecha_cita')
                <p class="text-red-500 text-sm mt-1">{{ $message }}</p>
            @enderror
        </div>

        <button type="submit" class="bg-green-500 text-white px-4 py-2 rounded">Guardar Cita</button>
    </form>
</body>
</html>
