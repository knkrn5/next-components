'use client';


export default function HydraErr
    () {

    if (typeof window === 'undefined') {
        // throw new Error("Hydra component cannot be rendered on the server.");
        return <div>Hydra server component</div>
    }

    return (
        <div>
           Client Component

        </div>
    )
}
