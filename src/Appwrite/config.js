import Conf from '../Conf/Conf.js'
import { Client, ID, Databases, Storage, Query } from "appwrite";

export class Service {
    client = new Client();
    Databases;
    bucket;

    constructor() {
             this.client
                 .setEndpoint(Conf.appwriteUrl)
                 .setProject(Conf.appwriteProjectId);
                  this.Databases = new Databases(this.client);
                  this.bucket = new Storage(this.client);
        }
async createPost(data) {
    try {
        console.log("FINAL DATA SENT TO APPWRITE:", data);

        return await this.Databases.createDocument(
            Conf.databaseId,
            Conf.collectionId,
            ID.unique(),
            {
                Title: data.Title || data.title,
                Content: data.Content || data.content,
                FeaturedImage: data.FeaturedImage || data.featuredImage,
                Status: data.Status || data.status,
                userId: data.userId
            }
        );

    } catch (error) {
        console.log("Appwrite service :: createPost :: error", error);
        return false;
    }
}




        async updatePost(slug, {title, content, featuredImage, Status}) {    
          try {
            return await this.Databases.updateDocument(
                Conf.databaseId,
                Conf.collectionId,
                slug,
                { title, content, featuredImage, Status }
            )
          } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);  
            return false
          }
        }  
        async deletePost(slug) {
            try {
                await this.Databases.deleteDocument(
                Conf.databaseId,
                Conf.collectionId,
                slug,
                )
                return true
            } catch (error) {
                console.log("Appwrite service :: updatePost :: error", error);
                return false
            }
        }  
        async getPost(slug){
            try {
                return await this.Databases.getDocument(
                Conf.databaseId,
                Conf.collectionId,
                slug,
                )
            } catch (error) {
                console.log("Appwrite service :: getPost :: error", error);
                return false
            }
        }  
        async getPosts( queries=[Query.equal("Status", "active")] ){
           try {
            return await this.Databases.listDocuments(
                Conf.databaseId,
                Conf.collectionId,
                queries,
    
            )
           } catch (error) {
            console.log("Appwrite service :: getPosts :: error", error);  
            return false  
           }
        }  
        
        
        async uploadFile(file){
            try {
                return await this.bucket.createFile(
                    Conf.bucketId,
                    ID.unique(),
                    file
                )
            } catch (error) {
                console.log("Appwrite service :: uploadFile :: error", error);
                return false;
            }
        }
        async deleteFile(fileId){
            try {
                await this.bucket.deleteFile(
                    Conf.bucketId,
                    fileId
                )
                return true;
                
            } catch (error) {
              console.log("Appwrite service :: deleteFile :: error", error);  
              return false;  
            }
        }
        getFilePreview(fileId){
   return this.bucket.getFileView(
      Conf.bucketId,
      fileId
   )
}


}

const service = new Service();
export default service;