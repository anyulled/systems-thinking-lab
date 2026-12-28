import {PlayCircle} from 'lucide-react'
export default function VideoLink({asset}:{asset:{href:string;poster:string;title:string;duration:string}}){
 return <a href={asset.href} className="media-link"><span className="media-thumbnail"><img src={asset.poster} alt="" width={1280} height={720} loading="lazy"/><span className="thumbnail-play"><PlayCircle size={22} aria-hidden="true"/></span></span><span className="media-copy"><small>Optional video · {asset.duration}</small><strong>{asset.title}</strong><small>Watch video</small></span></a>
}
