import React from 'react';

const ElectionsSection: React.FC = () => {
    const electionsFlyer = 'https://res.cloudinary.com/uwgwvmjn/image/upload/f_auto,q_auto/Elecciones-Estudiantiles-B-1';
    const representativePhoto = 'https://res.cloudinary.com/uwgwvmjn/image/upload/v1797023109/imagen_2026-12-11_150508261.png';

    return (
        <div className="w-full max-w-7xl mx-auto h-auto text-center md:text-left my-8 px-8 md:px-24">
            {/* Bloque 1 (Arriba): Nombramiento 26-27 */}
            <div className="mb-20 text-left">
                <div className="badge badge-primary badge-lg mb-2 text-xs sm:text-sm font-semibold tracking-wider text-white">
                    Comunidad
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold text-primary mb-12">
                    Consejo Estudiantil
                </h2>

                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body p-6 sm:p-10 space-y-6 text-base sm:text-lg leading-relaxed text-gray-700">
                        <p>
                            Se informa a la comunidad estudiantil que ha concluido el proceso electoral para la conformación de los Consejos Estudiantiles por escuela. En esta convocatoria, se recibió únicamente la postulación de una representación correspondiente a la Escuela de Ingeniería de Software.
                        </p>

                        <p>
                            El Consejo Estudiantil se constituye como el máximo órgano de representación del estudiantado, integrado por alumnos de las diversas unidades académicas. Su propósito fundamental es optimizar la comunicación entre la comunidad estudiantil y las distintas instancias universitarias, promoviendo iniciativas orientadas al bienestar, la satisfacción y el adecuado desarrollo académico integral.
                        </p>

                        <div>
                            <p className="font-semibold text-gray-800 mb-3">
                                Entre las principales funciones encomendadas a sus integrantes destacan:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Canalizar las inquietudes y observaciones de los estudiantes ante las respectivas direcciones de escuela.</li>
                                <li>Organizar y promover actividades que dinamicen la vida universitaria.</li>
                                <li>Fomentar la participación activa y colaborativa del estudiantado, impulsando un diálogo continuo, fluido y respetuoso con las autoridades de la institución.</li>
                            </ul>
                        </div>

                        <p>
                            A continuación, se presenta la representación electa que asumirá la integración del Consejo Estudiantil de la Escuela de Software para el periodo 2026-2027:
                        </p>

                        <div className="pt-4 flex flex-col items-center text-center space-y-4">
                            <h3 className="text-xl sm:text-2xl font-semibold text-primary leading-snug">
                                Consejo Estudiantil de la
                                <br />
                                Escuela de Ingeniería de Software
                            </h3>

                            <div className="w-52 sm:w-60 aspect-[4/5] bg-white rounded-lg overflow-hidden flex items-center justify-center shadow-sm">
                                <img
                                    src={representativePhoto}
                                    alt="Ian Mora Espinoza"
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <div className="space-y-1">
                                <h4 className="text-xl sm:text-2xl font-bold text-gray-900">
                                    Ian Mora Espinoza
                                </h4>
                                <p className="font-medium text-gray-700">
                                    Estudiante del Bachillerato en Ingeniería de Software
                                </p>
                            </div>

                            <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-gray-700">
                                Estudiante de Ingeniería del Software, Técnico en Desarrollo Web (C.T.P. Don Bosco) y Supervisor de Inteligencia Artificial. Apasionado por el uso responsable de la IA, la música (batería y trompeta) y el liderazgo aprendido en los Guías y Scouts de Costa Rica. “Me entusiasma equilibrar el estudio con el trabajo y apoyar a quienes inician su camino en la informática.”
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bloque 2 (Abajo): Convocatoria de elecciones (Proceso inactivo) */}
            <div className="mb-24">
                <div className="badge badge-primary badge-lg mb-2 text-xs sm:text-sm font-semibold tracking-wider text-white">
                    Comunidad
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold text-primary mb-16">
                    Elecciones Estudiantiles
                </h2>

                <div className="flex flex-col lg:flex-row items-center justify-around mx-auto gap-8">
                    <div className="w-full lg:w-[40%] mb-8 lg:mb-0">
                        <img
                            src={electionsFlyer}
                            alt="Convocatoria Elecciones Estudiantiles"
                            className="w-full max-w-lg mx-auto rounded-xl shadow-md"
                        />
                    </div>
                    <div className="w-full lg:w-[55%] text-left">
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body">
                                <span className="badge badge-neutral w-fit mb-2 font-semibold">
                                    Proceso inactivo
                                </span>

                                <h3 className="text-xl sm:text-2xl font-semibold mb-4 leading-tight">
                                    <span className="text-gray-600">¿Deseas inscribirte como candidato para formar</span>
                                    <span className="text-primary font-medium"> parte del Consejo Estudiantil de tu escuela?</span>
                                </h3>
                                <p className="mx-auto lg:mx-0 my-6 leading-relaxed text-lg text-gray-700">
                                    La <span className="text-primary">Universidad</span>{' '}
                                    <span className="text-primary font-din">CENFOTEC</span> invita a toda la Comunidad Estudiantil a participar del proceso electoral para elegir a los representantes estudiantiles que conformarán el Consejo Estudiantil de cada escuela. Las elecciones estudiantiles se realizarán una vez al año en el tercer periodo cuatrimestral.
                                </p>

                                <div className="alert bg-base-200 text-gray-700 mb-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6 text-gray-500">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    <div>
                                        <h4 className="font-bold text-gray-800">PROCESO CERRADO</h4>
                                        <div className="text-sm">El periodo de inscripción y elecciones se encuentra inactivo actualmente.</div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center gap-4">
                                    <button
                                        type="button"
                                        disabled
                                        aria-disabled="true"
                                        className="btn btn-disabled btn-lg text-sm sm:text-base font-semibold px-6 sm:px-8 w-full cursor-not-allowed"
                                    >
                                        Formulario de Inscripción de candidatos (Inactivo)
                                    </button>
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
            </div>
        </div>
    );
};

export default ElectionsSection;
