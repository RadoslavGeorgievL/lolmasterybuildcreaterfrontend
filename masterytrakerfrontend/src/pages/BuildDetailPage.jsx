import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Cookies from 'js-cookie';

import { getBuildById } from '../apis/buildApi';
import { getUserById } from '../apis/userApi';
import {
  fetchChampsFromDb,
  fetchItems,
  fetchRunesFromDb,
  fetchSpellsFromDb,
} from '../apis/loldataApi';
import { getCommentsByBuildId, addComment } from '../apis/buildCommentApi'; 

import Champion from '../components/Build/Champion';
import Item from '../components/Build/Item';
import Rune from '../components/Build/Rune';
import Spell from '../components/Build/Spell';
import Rating from '../components/Build/Rating';
import Comments from '../components/Build/Comments';

export default function BuildDetailPage() {
  const { id } = useParams();
  const [build, setBuild] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]); 
  const [champs, setChamps] = useState({});
  const [items, setItems] = useState({});
  const [runes, setRunes] = useState({});
  const [spells, setSpells] = useState({});
  const [version, setVersion] = useState('');
  const [itemMeta, setItemMeta] = useState({});
  const [runeMeta, setRuneMeta] = useState([]);

  const userId = Cookies.get('userId');
  const username = Cookies.get('username');

  useEffect(() => {
    async function load() {
      try {
        const b = await getBuildById(id);
        setBuild(b);

        const [userData, champData, itemData, runeData, spellData, commentData] = await Promise.all([
          getUserById(b.creatorId),
          fetchChampsFromDb(),
          fetchItems(),
          fetchRunesFromDb(),
          fetchSpellsFromDb(),
          getCommentsByBuildId(id) 
        ]);

        setUser(userData);
        setChamps(champData.champs || {});
        setItems(itemData.items || {});
        setRunes(runeData.runes || {});
        setSpells(spellData.spells || {});
        setComments(commentData); 
        setVersion(champData.version || '');

        const [itemMetaRes, runeMetaRes] = await Promise.all([
          fetch(`https://ddragon.leagueoflegends.com/cdn/${champData.version}/data/en_US/item.json`).then(res => res.json()),
          fetch(`https://ddragon.leagueoflegends.com/cdn/${champData.version}/data/en_US/runesReforged.json`).then(res => res.json())
        ]);

        setItemMeta(itemMetaRes.data || {});
        setRuneMeta(runeMetaRes || []);
      } catch (err) {
        console.error('Error loading build detail:', err);
      }
    }

    load();
  }, [id]);

 const handleNewComment = async (content) => {
  if (!userId) {
    throw { response: { status: 403 } }; 
  }

  try {
    const newComment = await addComment({
      buildId: parseInt(id),
      userId: parseInt(userId),
      content,
    });

    setComments(prev => [
      {
        ...newComment,
        username: username || 'You',
      },
      ...prev
    ]);

  } catch (err) {
    console.error('Failed to submit comment:', err.message);
    throw err; 
  }
};


  if (!build) {
    return <div className="text-center mt-10 text-lg font-semibold">Loading…</div>;
  }

  const champName = champs[build.championId];
  const champImg = champName
    ? `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champName.replace(/\s+/g, '')}.png`
    : null;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 text-base">
      <Link to="/" className="btn btn-sm mb-4">← Back</Link>

      <h1 className="text-4xl font-bold">{build.title}</h1>

      <Champion imgUrl={champImg} name={champName} username={user?.username} />

      <Item itemIds={build.itemIds} itemMeta={itemMeta} items={items} version={version} />

      <Rune title="Primary Runes" runeIds={build.primaryRuneIds} runeMeta={runeMeta} />
      <Rune title="Secondary Runes" runeIds={build.secondaryRuneIds} runeMeta={runeMeta} />

      <Spell spellIds={build.spellIds} spells={spells} version={version} />

      <Rating buildId={build.id} />

      <Comments comments={comments} onSubmit={handleNewComment} /> {/* ✅ */}
    </div>
  );
}
