

export default function Fragment() {
    return (
        <>
            <Post title="Hello" body="Hello World" />
            <Post title="Hello khmer" body="Hello World khmer" />
        </>
    )

    function Post({ title, body }: { title: string, body: string }) {
        return (
            <>
                <PostTitile title={title} />
                <PostBody body={body} />
            </>
        )
    }

    function PostTitile({ title }: { title: string }) {
        return (
            <h1>{title}</h1>
        )
    }

    function PostBody({ body }: { body: string }) {
        return (
            <p>{body}</p>
        )
    }
}