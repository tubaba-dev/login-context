import { Article } from '@/api/news'
import ScreenContainer from '@/components/ScreenContainer'
import SearchBar from '@/components/SearchBar'
import Spacer from '@/components/Spacer'
import { useNews } from '@/hooks/useNews'
import { router } from 'expo-router'
import React, { useCallback } from 'react'
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

const NewsIndex = () => {
  
  const {
    query,
    setQuery,
    onSearch,
    articles,
    onClear,
    hasMore,
    loadingMore,
    loadMore,
    firstLoading,
  } = useNews()

  const onArticlePressed = (article:Article) => {
    if(article.url){
      router.push({
        pathname:"/news/news_detail",
        params:{
          url: article.url,
          title: article.title,
        }
      })
    }
  }

  const onEndReach = useCallback(() => {
    if(!loadingMore && hasMore){
      loadMore()
    }
  }, [loadMore, loadingMore, hasMore])

  const renderArticle = useCallback(
    ({item}: {item:Article}) =>{
        return <Pressable style={({pressed}) => [{},pressed && {opacity:0.8}]} onPress={() =>onArticlePressed(item)}>
          <View style={{
            backgroundColor:"#ccc",
            paddingHorizontal:12,
            paddingVertical:13,
            borderRadius:8,
            marginBottom:12
          }}>
            <Text style={{fontWeight:"bold", marginBottom:8}}>{item.title}</Text>
            <Text numberOfLines={2} ellipsizeMode='tail'>{item.description}</Text>
          </View>
        </Pressable>
  }, [onArticlePressed])

  const handleListFooter = useCallback(() => {
    if (loadingMore){
      return (
        <View style={{alignItems:'center', flexDirection:'row', justifyContent:'center'}}>
          <ActivityIndicator/>
          <Text> Loading more articles...</Text>
        </View>
      )
    }

    if (!hasMore){
      return (
        <View style={{alignItems:'center'}}>
          <Text>No more news</Text>
        </View>
      )
    }
    return null
  }, [loadingMore, hasMore])

  return (
    <ScreenContainer>
      
      <View style={{
        alignItems:'center',
      }}>
        <SearchBar
          query={query}
          onChangeQuery={setQuery}
          onSearch={onSearch}
          hasResult={articles.length > 0}
          onClear={onClear}
        />
      </View>
      <Spacer/>

      {firstLoading ? (
        <View style={{flex: 1, justifyContent:'center', alignItems:'center'}}>
            <ActivityIndicator/>
        </View>
      ):(
        <FlatList
        data={articles}
        renderItem={renderArticle}
        removeClippedSubviews
        onEndReached={onEndReach}
        onEndReachedThreshold={0.3}
        ListFooterComponent={handleListFooter}
      />
      )
      
      }

      
    </ScreenContainer>
  )
}

export default NewsIndex

const styles = StyleSheet.create({})