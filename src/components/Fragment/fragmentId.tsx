import { Fragment } from "react"


const PostId = [
    {id: 1, title: "Hello", body: "Hello World"},
    {id: 2, title: "Hello CBC", body: "Hello world CBC"},
    {id: 3, title: "Hello World", body: "Hello world"},
]
export default function FragmentId() {
    return PostId.map ((post) => {
        return (
            <Fragment key={post.id}>
                <PostTitle title={post.title} />
                <PostBody body={post.body} />
            </Fragment>
        )
    })

    function PostTitle({ title } : {title : string}) {
        return <><h1>{title}</h1></>
    }

    function PostBody ({body} : {body : string}) {
        return <><h2>{body}</h2></>
    }
}