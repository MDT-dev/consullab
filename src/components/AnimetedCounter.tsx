import { useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const AnimatedCounter = ({ from = 0, to = 1000, duration = 2 }) => {
    // Definindo um valor animado que vamos atualizar
    const count = useMotionValue(from);
    // Convertendo o valor animado para um inteiro
    const roundedCount = useTransform(count, (latest) => Math.floor(latest));

    // Efeito para animar o valor de `from` até `to`
    // useEffect(() => {
    //     const controls = count.start({
    //         to: to,
    //         from: from,
    //         duration: duration,
    //         onUpdate: (latest) => count.set(latest),
    //     });

    //     return controls.stop;
    // }, [count, from, to, duration]);

    return (
        <motion.div>
            <motion.span>{roundedCount}</motion.span>
        </motion.div>
    );
};

export default AnimatedCounter;
