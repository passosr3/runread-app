import { books } from "@/lib/data";
import { notFound } from "next/navigation";
import RunPlayer from "@/components/run/run-player";

export default function RunPage({ params }: { params: { id: string } }) {
    const book = books.find(b => b.id === params.id);

    if (!book) {
        notFound();
    }

    return (
        <RunPlayer book={book} />
    )
}
