<!DOCTYPE html>
<html>
<head>
    <title>Listado de Citas</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="p-10 bg-gray-100">
    <h1 class="text-3xl font-bold mb-5">Citas Médicas</h1>

    <a href="{{ route('citas.create') }}" class="bg-blue-500 text-white px-4 py-2 rounded">Nueva Cita</a>

    @if(session('success'))
        <div class="bg-green-200 text-green-800 p-3 rounded mt-3 mb-3">
            {{ session('success') }}
        </div>
    @endif

    <ul class="mt-5 bg-white p-5 rounded shadow">
        @foreach($citas as $cita)
            <li class="border-b py-2 flex justify-between items-center">
                <span>
                    <strong>{{ $cita->nombre_paciente }}</strong> - {{ $cita->especialidad }} ({{ $cita->fecha_cita->format('Y-m-d') }})
                </span>

                <div class="flex gap-2">
                    <a href="{{ route('citas.edit', $cita->id) }}" class="bg-yellow-400 text-white px-3 py-1 rounded text-sm">Editar</a>

                    <form action="{{ route('citas.destroy', $cita->id) }}" method="POST" onsubmit="return confirm('¿Estás seguro?');">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="bg-red-500 text-white px-3 py-1 rounded text-sm">Eliminar</button>
                    </form>
                </div>
            </li>
        @endforeach
    </ul>
</body>
</html>
