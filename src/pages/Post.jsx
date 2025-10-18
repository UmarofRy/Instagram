import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPosts, getUsers } from '../api/users.js'
import VideoCard from '../components/VideoCard.jsx'
import LikeButton from '../components/LikeButton.jsx'
import CommentBox from '../components/CommentBox.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import '../styles/Home.css'

export default function Post(){
  const { id } = useParams()
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    Promise.all([getPosts(), getUsers()]).then(([p,u])=>{
      if(!mounted) return
      setPosts(p||[])
      setUsers(u||[])
      setLoading(false)
    }).catch(()=> setLoading(false))
    return ()=>{ mounted=false }
  },[])

  const post = useMemo(()=> (posts||[]).find(p=> String(p.id)===String(id)), [posts, id])
  const userMap = useMemo(()=> Object.fromEntries(users.map(u=>[u.id, u])), [users])

  if(loading) return <div className="feed-loading">Loading post...</div>
  if(!post) return <div className="feed-empty">Post not found.</div>

  return (
    <div className="feed-container" style={{ maxWidth: 720, margin: '0 auto' }}>
      <div className="feed-item">
        <VideoCard post={post} channel={userMap[post.authorId]} />
        <div className="feed-actions">
          <LikeButton post={post} currentUser={user} onChange={()=>{}} />
        </div>
        <CommentBox postId={post.id} notifyUserId={post.authorId} />
      </div>
    </div>
  )
}
