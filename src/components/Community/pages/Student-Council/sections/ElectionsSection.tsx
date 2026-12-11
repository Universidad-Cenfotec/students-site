import React from 'react';

const ElectionsSection: React.FC = () => {
    const electionsFlyer = 'https://res.cloudinary.com/uwgwvmjn/image/upload/f_auto,q_auto/Elecciones-Estudiantiles-B-1';
    const representativePhoto = 'https://res.cloudinary.com/uwgwvmjn/image/upload/v1797023109/imagen_2026-12-11_150508261.png';

    return (
        <div className="w-full max-w-7xl mx-auto h-auto text-center md:text-left my-8 px-8 md:px-24">
            <div className="badge badge-primary badge-lg mb-2 text-xs sm:text-sm font-semibold tracking-wider text-white">
                Comunidad
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-primary mb-16">
                Elecciones Estudiantiles
            </h2>

            {/* Bloque principal: Convocatoria e información del proceso */}
            <div className="flex flex-col lg:flex-row items-center justify-around mx-auto mb-16 gap-8">
                <div className="w-full lg:w-[40%] mb-8 lg:mb-0">
                    <img
                        src={electionsFlyer}
                        alt="Academic Calendar Graphic"
                        className="w-full max-w-lg mx-auto rounded-xl shadow-md"
                    />
                </div>
                <div className="w-full lg:w-[55%] text-left">
                    <div className="card bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h3 className="text-xl sm:text-2xl font-semibold mb-4 leading-tight">
                                <span className="text-gray-600">¿Deseas inscribirte como candidato para formar</span>
                                <span className="text-primary font-medium"> parte del Consejo Estudiantil de tu escuela?</span>
                            </h3>
                            <p className="mx-auto lg:mx-0 my-6 leading-relaxed text-lg">
                                La <span className="text-primary">Universidad</span>{' '}
                                <span className="text-primary font-din">CENFOTEC</span> invita a toda la Comunidad Estudiantil a participar del proceso electoral para elegir a los representantes estudiantiles que conformarán el Consejo Estudiantil de cada escuela. Las elecciones estudiantiles se realizarán una vez al año en el tercer periodo cuatrimestral.
                            </p>

                            <div className="alert alert-info mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                <div>
                                    <h4 className="font-bold">PERIODO DE INSCRIPCIÓN DE CANDIDATOS:</h4>
                                    <div className="text-sm">05 de octubre al 02 de noviembre, 2026</div>
                                </div>
                            </div>

                            <div className="alert alert-warning mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                                </svg>
                                <div>
                                    <h4 className="font-bold">PERIODO DE ELECCIONES ESTUDIANTILES:</h4>
                                    <div className="text-sm">09 de noviembre al 16 de noviembre, 2026</div>
                                </div>
                            </div>

                            <div className="flex flex-col items-center gap-4">
                                <a
                                    href="https://forms.zoho.com/pbrenes/form/Formulariodeinscripcindecandidatosparaformarparted/formperma/6A2nIg0hvdOjOTxfflMD-wS5lRyIu1d3Y7KAwp3nORU?zf_lang=es"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary text-white btn-lg text-sm sm:text-base font-semibold px-6 sm:px-8 w-full"
                                >
                                    Formulario de Inscripción de candidatos
                                </a>
                                <a
                                    href="https://drive.google.com/file/d/1D8E7z6_j-IfVV8VPhWkNdtlPJ6VYDmaM/view"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline btn-secondary btn-lg text-sm sm:text-base font-semibold px-6 sm:px-8 hover:text-white w-full"
                                >
                                    Reglamento para la Organización Estudiantil
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Nuevo Bloque: Resultados y Consejo Estudiantil Electo 2026-2027 */}
            <div className="mb-24 text-left">
                <div className="card bg-base-100 shadow-xl border border-base-200">
                    <div className="card-body p-6 sm:p-10">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="badge badge-success text-white font-semibold px-3 py-3">
                                Proceso Concluido
                            </span>
                            <span className="text-sm font-medium text-gray-500">
                                Periodo 2026 – 2027
                            </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-semibold text-primary mb-6">
                            Representación Electa del Consejo Estudiantil
                        </h3>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            {/* Columna Izquierda: Comunicado y Funciones */}
                            <div className="lg:col-span-7 space-y-4 text-base sm:text-lg leading-relaxed text-gray-700">
                                <p>
                                    Se informa a la comunidad estudiantil que ha concluido el proceso electoral para la conformación de los Consejos Estudiantiles por escuela. En esta convocatoria, se recibió únicamente la postulación de una representación correspondiente a la{' '}
                                    <span className="font-semibold text-primary">
                                        Escuela de Ingeniería de Software
                                    </span>.
                                </p>

                                <p>
                                    El Consejo Estudiantil se constituye como el máximo órgano de representación del estudiantado, integrado por alumnos de las diversas unidades académicas. Su propósito fundamental es optimizar la comunicación entre la comunidad estudiantil y las distintas instancias universitarias, promoviendo iniciativas orientadas al bienestar, la satisfacción y el adecuado desarrollo académico integral.
                                </p>

                                <div className="pt-2">
                                    <h4 className="font-semibold text-gray-800 mb-3">
                                        Entre las principales funciones encomendadas a sus integrantes destacan:
                                    </h4>
                                    <ul className="space-y-2.5 text-base">
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-primary font-bold mt-0.5">•</span>
                                            <span>
                                                Canalizar las inquietudes y observaciones de los estudiantes ante las respectivas direcciones de escuela.
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-primary font-bold mt-0.5">•</span>
                                            <span>
                                                Organizar y promover actividades que dinamicen la vida universitaria.
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-primary font-bold mt-0.5">•</span>
                                            <span>
                                                Fomentar la participación activa y colaborativa del estudiantado, impulsando un diálogo continuo, fluido y respetuoso con las autoridades de la institución.
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Columna Derecha: Tarjeta del Representante Electo */}
                            <div className="lg:col-span-5">
                                <div className="card bg-base-100 border border-base-200 border-t-4 border-t-primary shadow-md">
                                    <div className="card-body p-6 items-center text-center">
                                        <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                                            Consejo Estudiantil de la Escuela de Ingeniería de Software
                                        </div>

                                        <div className="w-44 sm:w-48 aspect-[4/5] bg-white rounded-lg overflow-hidden flex items-center justify-center mb-4">
                                            <img
                                                src={representativePhoto}
                                                alt="Ian Mora Espinoza - Estudiante del Bachillerato en Ingeniería de Software"
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        <h4 className="text-xl sm:text-2xl font-bold text-gray-900">
                                            Ian Mora Espinoza
                                        </h4>
                                        <p className="text-sm font-semibold text-gray-700 mb-4">
                                            Estudiante del Bachillerato en Ingeniería de Software
                                        </p>

                                        <div className="divider my-1 w-full"></div>

                                        <p className="text-sm text-gray-700 leading-relaxed text-left mt-2 mb-4">
                                            Estudiante de Ingeniería del Software, Técnico en Desarrollo Web (C.T.P. Don Bosco) y Supervisor de Inteligencia Artificial. Apasionado por el uso responsable de la IA, la música (batería y trompeta) y el liderazgo aprendido en los Guías y Scouts de Costa Rica.
                                        </p>

                                        <blockquote className="bg-base-200/60 p-4 rounded-lg border-l-4 border-primary italic text-sm text-gray-700 text-left w-full">
                                            “Me entusiasma equilibrar el estudio con el trabajo y apoyar a quienes inician su camino en la informática.”
                                        </blockquote>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ElectionsSection;