// src/hooks/useFavorites.js
import { useState, useEffect } from "react";

const KEY = "myitems:favorites";

export function useFavorites() {
    const [ids, setIds] = useState(() => {
        const saved = localStorage.getItem(KEY);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(KEY, JSON.stringify(ids));
    }, [ids]);

    const add = (id) => setIds([...ids, id]);
    const remove = (id) => setIds(ids.filter((favId) => favId !== id));
    const has = (id) => ids.includes(id);

    return { ids, add, remove, has };
}