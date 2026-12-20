export default function PausedPage() {
  return (
    <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:'24px',background:'#f5f4ed',color:'#193b2d',fontFamily:'system-ui, sans-serif'}}>
      <section style={{maxWidth:560,width:'100%',padding:'36px 24px',border:'1px solid #d8ded3',borderRadius:16,background:'#fff',textAlign:'center'}}>
        <p style={{fontSize:15,letterSpacing:'0.08em',fontWeight:700,color:'#193b2d'}}>KERALA SPA HOME</p>
        <h1 style={{fontSize:'clamp(26px, 6vw, 36px)',lineHeight:1.25,margin:'16px 0',color:'#193b2d'}}>Services temporarily paused</h1>
        <p style={{fontSize:17,lineHeight:1.6,color:'#3b5046'}}>We are not accepting new spa appointments, retreat enquiries or specialist applications at this time. Thank you for your understanding.</p>
        <p lang="hi" style={{fontSize:16,lineHeight:1.6,color:'#3b5046',marginTop:18}}>फिलहाल हमारी सेवाएं और नई बुकिंग बंद हैं।</p>
      </section>
    </main>
  );
}
