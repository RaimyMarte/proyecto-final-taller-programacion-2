// Mock data para los productos farmacéuticos (ya que no hay API)
const farmaciaData = {
    productos: [
        // ANALGÉSICOS
        { id: 1, nombre: 'Paracetamol 500mg', categoria: 'Analgésico', precio: 5.50, descripcion: 'Alivio del dolor leve a moderado y reducción de la fiebre. 20 tabletas.', imagenUrl: 'img/analgesicos.png' },
        { id: 2, nombre: 'Aspirina 100mg', categoria: 'Analgésico', precio: 4.80, descripcion: 'Ácido acetilsalicílico. Protector cardiovascular. 28 tabletas.', imagenUrl: 'img/analgesicos.png' },
        { id: 3, nombre: 'Acetaminofén 650mg', categoria: 'Analgésico', precio: 6.20, descripcion: 'Analgésico y antipirético de acción rápida.', imagenUrl: 'img/analgesicos.png' },
        { id: 4, nombre: 'Ketorolaco 10mg', categoria: 'Analgésico', precio: 8.50, descripcion: 'Alivio a corto plazo del dolor agudo moderado a intenso.', imagenUrl: 'img/analgesicos.png' },
        { id: 5, nombre: 'Tramadol 50mg', categoria: 'Analgésico', precio: 12.00, descripcion: 'Analgésico de acción central para dolor moderado a severo.', imagenUrl: 'img/analgesicos.png' },
        { id: 6, nombre: 'Naproxeno 250mg', categoria: 'Analgésico', precio: 7.00, descripcion: 'Alivio del dolor y reducción de la inflamación.', imagenUrl: 'img/analgesicos.png' },
        { id: 7, nombre: 'Dipirona 500mg', categoria: 'Analgésico', precio: 5.00, descripcion: 'Antipirético y analgésico potente.', imagenUrl: 'img/analgesicos.png' },
        { id: 8, nombre: 'Diclofenaco 50mg', categoria: 'Analgésico', precio: 6.80, descripcion: 'Tratamiento del dolor crónico y agudo.', imagenUrl: 'img/analgesicos.png' },
        { id: 9, nombre: 'Clonixinato de Lisina 125mg', categoria: 'Analgésico', precio: 9.50, descripcion: 'Indicado para migrañas y dolores intensos.', imagenUrl: 'img/analgesicos.png' },
        { id: 10, nombre: 'Meloxicam 15mg', categoria: 'Analgésico', precio: 11.00, descripcion: 'Alivio del dolor en enfermedades articulares.', imagenUrl: 'img/analgesicos.png' },

        // ANTIINFLAMATORIOS
        { id: 11, nombre: 'Ibuprofeno 400mg', categoria: 'Antiinflamatorio', precio: 7.20, descripcion: 'Antiinflamatorio no esteroideo para dolores musculares y fiebre.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 12, nombre: 'Ibuprofeno 600mg', categoria: 'Antiinflamatorio', precio: 9.00, descripcion: 'Mayor concentración para inflamaciones severas.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 13, nombre: 'Celecoxib 200mg', categoria: 'Antiinflamatorio', precio: 15.50, descripcion: 'Alivio en artritis reumatoide y osteoartritis.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 14, nombre: 'Piroxicam 20mg', categoria: 'Antiinflamatorio', precio: 8.30, descripcion: 'Tratamiento de artritis y dolores musculares agudos.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 15, nombre: 'Indometacina 25mg', categoria: 'Antiinflamatorio', precio: 10.00, descripcion: 'Efectivo en ataques agudos de gota.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 16, nombre: 'Diclofenaco Potásico 50mg', categoria: 'Antiinflamatorio', precio: 7.50, descripcion: 'Rápida absorción para alivio rápido de inflamación.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 17, nombre: 'Nimesulida 100mg', categoria: 'Antiinflamatorio', precio: 8.80, descripcion: 'Antiinflamatorio y antipirético de segunda línea.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 18, nombre: 'Ketoprofeno 100mg', categoria: 'Antiinflamatorio', precio: 10.50, descripcion: 'Antiinflamatorio potente para dolor crónico.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 19, nombre: 'Naproxeno Sódico 550mg', categoria: 'Antiinflamatorio', precio: 12.20, descripcion: 'Acción prolongada para la inflamación articular.', imagenUrl: 'img/antiinflamatorios.png' },
        { id: 20, nombre: 'Dexketoprofeno 25mg', categoria: 'Antiinflamatorio', precio: 13.00, descripcion: 'Alivio rápido de dolores musculares e inflamación.', imagenUrl: 'img/antiinflamatorios.png' },

        // SUPLEMENTOS
        { id: 21, nombre: 'Vitamina C + Zinc', categoria: 'Suplementos', precio: 12.00, descripcion: 'Refuerza el sistema inmunológico. 30 cápsulas.', imagenUrl: 'img/suplementos.png' },
        { id: 22, nombre: 'Multivitamínico Adultos', categoria: 'Suplementos', precio: 18.50, descripcion: 'Complejo con vitaminas y minerales esenciales.', imagenUrl: 'img/suplementos.png' },
        { id: 23, nombre: 'Calcio + Vitamina D3', categoria: 'Suplementos', precio: 14.00, descripcion: 'Para la salud ósea y articular.', imagenUrl: 'img/suplementos.png' },
        { id: 24, nombre: 'Omega 3, 6, 9', categoria: 'Suplementos', precio: 22.00, descripcion: 'Ácidos grasos esenciales para la salud cardiovascular.', imagenUrl: 'img/suplementos.png' },
        { id: 25, nombre: 'Magnesio Quelado 400mg', categoria: 'Suplementos', precio: 16.50, descripcion: 'Mejora la función muscular y nerviosa.', imagenUrl: 'img/suplementos.png' },
        { id: 26, nombre: 'Vitamina B Complex', categoria: 'Suplementos', precio: 15.00, descripcion: 'Aporta energía y apoya el sistema nervioso.', imagenUrl: 'img/suplementos.png' },
        { id: 27, nombre: 'Colágeno Hidrolizado', categoria: 'Suplementos', precio: 28.00, descripcion: 'Para la salud de la piel, cabello y articulaciones.', imagenUrl: 'img/suplementos.png' },
        { id: 28, nombre: 'Hierro 65mg', categoria: 'Suplementos', precio: 10.50, descripcion: 'Previene y trata la anemia ferropénica.', imagenUrl: 'img/suplementos.png' },
        { id: 29, nombre: 'Probióticos 10 Billones', categoria: 'Suplementos', precio: 25.00, descripcion: 'Mejora la salud digestiva y flora intestinal.', imagenUrl: 'img/suplementos.png' },
        { id: 30, nombre: 'Melatonina 5mg', categoria: 'Suplementos', precio: 13.50, descripcion: 'Ayuda a regular el ciclo del sueño.', imagenUrl: 'img/suplementos.png' },

        // RESPIRATORIOS
        { id: 31, nombre: 'Jarabe Expectorante', categoria: 'Respiratorio', precio: 15.00, descripcion: 'Para el alivio de la tos con flema y congestión. 120ml.', imagenUrl: 'img/respiratorios.png' },
        { id: 32, nombre: 'Jarabe Antitusivo', categoria: 'Respiratorio', precio: 14.50, descripcion: 'Calma la tos seca e irritativa.', imagenUrl: 'img/respiratorios.png' },
        { id: 33, nombre: 'Salbutamol Inhalador', categoria: 'Respiratorio', precio: 18.00, descripcion: 'Broncodilatador de rescate para el asma.', imagenUrl: 'img/respiratorios.png' },
        { id: 34, nombre: 'Loratadina 10mg', categoria: 'Respiratorio', precio: 8.00, descripcion: 'Antihistamínico para alergias y rinitis.', imagenUrl: 'img/respiratorios.png' },
        { id: 35, nombre: 'Cetirizina 10mg', categoria: 'Respiratorio', precio: 9.50, descripcion: 'Alivio rápido de síntomas alérgicos.', imagenUrl: 'img/respiratorios.png' },
        { id: 36, nombre: 'Desloratadina 5mg', categoria: 'Respiratorio', precio: 12.00, descripcion: 'Antihistamínico no sedante.', imagenUrl: 'img/respiratorios.png' },
        { id: 37, nombre: 'Spray Agua de Mar', categoria: 'Respiratorio', precio: 16.50, descripcion: 'Higiene nasal y descongestión natural.', imagenUrl: 'img/respiratorios.png' },
        { id: 38, nombre: 'Gotas Nasales', categoria: 'Respiratorio', precio: 7.50, descripcion: 'Descongestionante nasal tópico (Oximetazolina).', imagenUrl: 'img/respiratorios.png' },
        { id: 39, nombre: 'Ungüento Mentol', categoria: 'Respiratorio', precio: 6.00, descripcion: 'Alivio de la congestión y dolores musculares.', imagenUrl: 'img/respiratorios.png' },
        { id: 40, nombre: 'Té Respiratorio Herbal', categoria: 'Respiratorio', precio: 5.50, descripcion: 'Infusión de hierbas para vías respiratorias.', imagenUrl: 'img/respiratorios.png' },

        // PRIMEROS AUXILIOS
        { id: 41, nombre: 'Kit Primeros Auxilios', categoria: 'Primeros Auxilios', precio: 25.00, descripcion: 'Incluye gasas, alcohol, tiritas, esparadrapo y tijeras.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 42, nombre: 'Alcohol Isopropílico 70%', categoria: 'Primeros Auxilios', precio: 3.50, descripcion: 'Desinfectante tópico. 250ml.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 43, nombre: 'Agua Oxigenada', categoria: 'Primeros Auxilios', precio: 2.80, descripcion: 'Antiséptico para limpieza de heridas. 200ml.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 44, nombre: 'Algodón Estéril', categoria: 'Primeros Auxilios', precio: 4.00, descripcion: 'Rollo de algodón 100% puro. 100g.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 45, nombre: 'Gasas Estériles 10x10', categoria: 'Primeros Auxilios', precio: 5.50, descripcion: 'Paquete con 10 sobres de gasas.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 46, nombre: 'Esparadrapo Hipoalergénico', categoria: 'Primeros Auxilios', precio: 3.20, descripcion: 'Cinta adhesiva médica.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 47, nombre: 'Vendas Elásticas', categoria: 'Primeros Auxilios', precio: 6.00, descripcion: 'Para inmovilización y compresión.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 48, nombre: 'Curitas (Caja x100)', categoria: 'Primeros Auxilios', precio: 4.50, descripcion: 'Tiritas adhesivas surtidas.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 49, nombre: 'Yodo Povidona', categoria: 'Primeros Auxilios', precio: 7.00, descripcion: 'Solución antiséptica tópica. 60ml.', imagenUrl: 'img/primeros_auxilios.png' },
        { id: 50, nombre: 'Termómetro Digital', categoria: 'Primeros Auxilios', precio: 12.00, descripcion: 'Medición rápida y precisa de temperatura.', imagenUrl: 'img/primeros_auxilios.png' }
    ]
};
